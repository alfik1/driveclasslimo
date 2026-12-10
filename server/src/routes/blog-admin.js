import { Router } from "express";
import { pool } from "../db.js";
import { requireAdmin } from "../middleware/require-admin.js";
import { sameSiteOnly } from "../middleware/same-site-only.js";
import { removeImage, saveImage, uploadForm } from "../middleware/upload.js";
import { makeSlug } from "../utils/slug.js";

const router = Router();
router.use(requireAdmin, sameSiteOnly);

const pickLang = (value) => (value === "ar" ? "ar" : "en");
const clean = (value, max) => (typeof value === "string" ? value.trim().slice(0, max) : "");

const toPost = (row) => ({
  id: row.id,
  lang: row.lang,
  slug: row.slug,
  title: row.title,
  excerpt: row.excerpt,
  content: row.content,
  image: row.image,
  status: row.status,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
  publishedAt: row.published_at,
});

/** Runs the upload middleware and answers with a clear message when the photo is too big */
const parseForm = (req, res, next) =>
  uploadForm(req, res, (error) => {
    if (!error) return next();
    const message = error.code === "LIMIT_FILE_SIZE" ? "The photo is too big. Use a photo under 5 MB." : "The form could not be read.";
    return res.status(400).json({ message });
  });

/** A slug that is not used yet in that language */
async function freeSlug(lang, wanted, ignoreId = 0) {
  const base = makeSlug(wanted);
  for (let number = 1; ; number += 1) {
    const slug = number === 1 ? base : `${base}-${number}`;
    const { rowCount } = await pool.query("SELECT 1 FROM blog_posts WHERE lang = $1 AND slug = $2 AND id <> $3", [lang, slug, ignoreId]);
    if (rowCount === 0) return slug;
  }
}

function readFields(body) {
  return {
    lang: pickLang(body.lang),
    title: clean(body.title, 200),
    excerpt: clean(body.excerpt, 400),
    content: typeof body.content === "string" ? body.content.trim().slice(0, 100000) : "",
    status: body.status === "draft" ? "draft" : "published",
    slug: clean(body.slug, 80),
  };
}

const invalid = (fields) => (!fields.title ? "Enter a title." : !fields.content ? "Enter the content." : "");

// ---- Blog page header text (one row per language) ----
router.get("/settings", async (_req, res, next) => {
  try {
    const { rows } = await pool.query("SELECT lang, header_title, header_text FROM blog_settings");
    res.json({ settings: Object.fromEntries(rows.map((row) => [row.lang, { headerTitle: row.header_title, headerText: row.header_text }])) });
  } catch (error) {
    next(error);
  }
});

router.put("/settings/:lang", async (req, res, next) => {
  try {
    const lang = pickLang(req.params.lang);
    const headerTitle = clean(req.body?.headerTitle, 120);
    const headerText = clean(req.body?.headerText, 400);
    if (!headerTitle) return res.status(400).json({ message: "Enter the header title." });
    await pool.query(
      `INSERT INTO blog_settings (lang, header_title, header_text) VALUES ($1, $2, $3)
       ON CONFLICT (lang) DO UPDATE SET header_title = EXCLUDED.header_title, header_text = EXCLUDED.header_text`,
      [lang, headerTitle, headerText],
    );
    return res.json({ settings: { headerTitle, headerText } });
  } catch (error) {
    return next(error);
  }
});

// ---- Posts ----
router.get("/", async (_req, res, next) => {
  try {
    const { rows } = await pool.query("SELECT * FROM blog_posts ORDER BY updated_at DESC, id DESC");
    res.json({ posts: rows.map(toPost) });
  } catch (error) {
    next(error);
  }
});

router.get("/:id(\\d+)", async (req, res, next) => {
  try {
    const { rows } = await pool.query("SELECT * FROM blog_posts WHERE id = $1", [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ message: "Post not found." });
    return res.json({ post: toPost(rows[0]) });
  } catch (error) {
    return next(error);
  }
});

router.post("/", parseForm, async (req, res, next) => {
  let image = null;
  try {
    const fields = readFields(req.body);
    const problem = invalid(fields);
    if (problem) return res.status(400).json({ message: problem });

    if (req.file) image = await saveImage(req.file);
    const slug = await freeSlug(fields.lang, fields.slug || fields.title);
    const { rows } = await pool.query(
      `INSERT INTO blog_posts (lang, slug, title, excerpt, content, image, status, published_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, CASE WHEN $7 = 'published' THEN now() END)
       RETURNING *`,
      [fields.lang, slug, fields.title, fields.excerpt, fields.content, image, fields.status],
    );
    return res.status(201).json({ post: toPost(rows[0]) });
  } catch (error) {
    await removeImage(image);
    return next(error);
  }
});

router.put("/:id(\\d+)", parseForm, async (req, res, next) => {
  let newImage = null;
  try {
    const current = await pool.query("SELECT * FROM blog_posts WHERE id = $1", [req.params.id]);
    if (current.rows.length === 0) return res.status(404).json({ message: "Post not found." });
    const old = current.rows[0];

    const fields = readFields(req.body);
    const problem = invalid(fields);
    if (problem) return res.status(400).json({ message: problem });

    if (req.file) newImage = await saveImage(req.file);
    const removeOld = Boolean(newImage) || req.body.removeImage === "1";
    const image = removeOld ? newImage : old.image;
    const slug = await freeSlug(fields.lang, fields.slug || old.slug, old.id);

    const { rows } = await pool.query(
      `UPDATE blog_posts
          SET lang = $2, slug = $3, title = $4, excerpt = $5, content = $6, image = $7, status = $8,
              published_at = CASE WHEN $8 = 'published' THEN COALESCE(published_at, now()) ELSE published_at END,
              updated_at = now()
        WHERE id = $1
        RETURNING *`,
      [old.id, fields.lang, slug, fields.title, fields.excerpt, fields.content, image, fields.status],
    );
    if (removeOld) await removeImage(old.image);
    return res.json({ post: toPost(rows[0]) });
  } catch (error) {
    await removeImage(newImage);
    return next(error);
  }
});

router.delete("/:id(\\d+)", async (req, res, next) => {
  try {
    const { rows } = await pool.query("DELETE FROM blog_posts WHERE id = $1 RETURNING image", [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ message: "Post not found." });
    await removeImage(rows[0].image);
    return res.json({ ok: true });
  } catch (error) {
    return next(error);
  }
});

export default router;
