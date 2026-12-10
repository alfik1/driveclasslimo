import { Router } from "express";
import { pool } from "../db.js";

const router = Router();
const pickLang = (value) => (value === "ar" ? "ar" : "en");

/** Blog page: header text and the list of published posts */
router.get("/", async (req, res, next) => {
  try {
    const lang = pickLang(req.query.lang);
    const [settings, posts] = await Promise.all([
      pool.query("SELECT header_title, header_text FROM blog_settings WHERE lang = $1", [lang]),
      pool.query(
        `SELECT slug, title, excerpt, image, published_at
           FROM blog_posts
          WHERE lang = $1 AND status = 'published'
          ORDER BY published_at DESC, id DESC`,
        [lang],
      ),
    ]);
    const header = settings.rows[0] ?? { header_title: "Blog", header_text: "" };
    res.json({
      header: { title: header.header_title, text: header.header_text },
      posts: posts.rows.map((row) => ({
        slug: row.slug,
        title: row.title,
        excerpt: row.excerpt,
        image: row.image,
        publishedAt: row.published_at,
      })),
    });
  } catch (error) {
    next(error);
  }
});

/** One full post */
router.get("/:slug", async (req, res, next) => {
  try {
    const { rows } = await pool.query(
      `SELECT slug, title, excerpt, content, image, published_at, updated_at
         FROM blog_posts
        WHERE lang = $1 AND slug = $2 AND status = 'published'`,
      [pickLang(req.query.lang), req.params.slug],
    );
    if (rows.length === 0) return res.status(404).json({ message: "Post not found." });
    const post = rows[0];
    return res.json({
      post: {
        slug: post.slug,
        title: post.title,
        excerpt: post.excerpt,
        content: post.content,
        image: post.image,
        publishedAt: post.published_at,
        updatedAt: post.updated_at,
      },
    });
  } catch (error) {
    return next(error);
  }
});

export default router;
