import { Router } from "express";
import { pool } from "../db.js";
import { requireAdmin } from "../middleware/require-admin.js";
import { sameSiteOnly } from "../middleware/same-site-only.js";
import { removeImage, saveImage, uploadPhotos } from "../middleware/upload.js";

const router = Router();
router.use(requireAdmin, sameSiteOnly);

const MAX_PHOTOS = 10;
const clean = (value, max) => (typeof value === "string" ? value.trim().slice(0, max) : "");
const whole = (value, min, max, fallback) => {
  const number = Number.parseInt(value, 10);
  return Number.isFinite(number) ? Math.min(max, Math.max(min, number)) : fallback;
};

const toVehicle = (row, photos) => ({
  id: row.id,
  nameEn: row.name_en,
  nameAr: row.name_ar,
  textEn: row.text_en,
  textAr: row.text_ar,
  passengers: row.passengers,
  bags: row.bags,
  sortOrder: row.sort_order,
  active: row.active,
  updatedAt: row.updated_at,
  photos: photos.map((photo) => ({ id: photo.id, path: photo.path })),
});

const parseForm = (req, res, next) =>
  uploadPhotos(req, res, (error) => {
    if (!error) return next();
    const message =
      error.code === "LIMIT_FILE_SIZE"
        ? "A photo is too big. Use photos under 5 MB."
        : error.code === "LIMIT_UNEXPECTED_FILE" || error.code === "LIMIT_FILE_COUNT"
          ? `Use up to ${MAX_PHOTOS} photos.`
          : "The form could not be read.";
    return res.status(400).json({ message });
  });

function readFields(body) {
  return {
    nameEn: clean(body.nameEn, 120),
    nameAr: clean(body.nameAr, 120),
    textEn: clean(body.textEn, 600),
    textAr: clean(body.textAr, 600),
    passengers: whole(body.passengers, 1, 60, 3),
    bags: whole(body.bags, 0, 60, 2),
    sortOrder: whole(body.sortOrder, 0, 9999, null),
    active: body.active !== "0" && body.active !== "false",
  };
}

async function photosOf(ids) {
  const { rows } = await pool.query("SELECT id, vehicle_id, path FROM vehicle_photos WHERE vehicle_id = ANY($1) ORDER BY sort_order, id", [ids]);
  return rows;
}

router.get("/", async (_req, res, next) => {
  try {
    const { rows } = await pool.query("SELECT * FROM vehicles ORDER BY sort_order, id");
    const photos = await photosOf(rows.map((row) => row.id));
    res.json({ vehicles: rows.map((row) => toVehicle(row, photos.filter((photo) => photo.vehicle_id === row.id))) });
  } catch (error) {
    next(error);
  }
});

router.get("/:id(\\d+)", async (req, res, next) => {
  try {
    const { rows } = await pool.query("SELECT * FROM vehicles WHERE id = $1", [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ message: "Vehicle not found." });
    return res.json({ vehicle: toVehicle(rows[0], await photosOf([rows[0].id])) });
  } catch (error) {
    return next(error);
  }
});

router.post("/", parseForm, async (req, res, next) => {
  const saved = [];
  const client = await pool.connect();
  try {
    const fields = readFields(req.body);
    if (!fields.nameEn) return res.status(400).json({ message: "Enter the vehicle name (English)." });
    const files = req.files ?? [];

    for (const file of files) saved.push(await saveImage(file, "fleet"));

    await client.query("BEGIN");
    const order =
      fields.sortOrder ?? (await client.query("SELECT COALESCE(MAX(sort_order), 0) + 1 AS next FROM vehicles")).rows[0].next;
    const { rows } = await client.query(
      `INSERT INTO vehicles (name_en, name_ar, text_en, text_ar, passengers, bags, sort_order, active)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
      [fields.nameEn, fields.nameAr, fields.textEn, fields.textAr, fields.passengers, fields.bags, order, fields.active],
    );
    for (const [index, path] of saved.entries()) {
      await client.query("INSERT INTO vehicle_photos (vehicle_id, path, sort_order) VALUES ($1, $2, $3)", [rows[0].id, path, index]);
    }
    await client.query("COMMIT");
    return res.status(201).json({ vehicle: toVehicle(rows[0], await photosOf([rows[0].id])) });
  } catch (error) {
    await client.query("ROLLBACK").catch(() => {});
    await Promise.all(saved.map(removeImage));
    return next(error);
  } finally {
    client.release();
  }
});

/** keepPhotos = the ids of the existing photos to keep, in the wanted order. Any other photo is deleted. New photos are added after them. */
router.put("/:id(\\d+)", parseForm, async (req, res, next) => {
  const saved = [];
  const client = await pool.connect();
  try {
    const current = await client.query("SELECT * FROM vehicles WHERE id = $1", [req.params.id]);
    if (current.rows.length === 0) return res.status(404).json({ message: "Vehicle not found." });
    const id = current.rows[0].id;

    const fields = readFields(req.body);
    if (!fields.nameEn) return res.status(400).json({ message: "Enter the vehicle name (English)." });

    const existing = await photosOf([id]);
    let keep;
    try {
      keep = JSON.parse(req.body.keepPhotos ?? "[]").map(Number);
    } catch {
      keep = existing.map((photo) => photo.id);
    }
    keep = keep.filter((photoId) => existing.some((photo) => photo.id === photoId));
    const files = req.files ?? [];
    if (keep.length + files.length > MAX_PHOTOS) return res.status(400).json({ message: `Use up to ${MAX_PHOTOS} photos.` });

    for (const file of files) saved.push(await saveImage(file, "fleet"));

    await client.query("BEGIN");
    await client.query(
      `UPDATE vehicles SET name_en = $2, name_ar = $3, text_en = $4, text_ar = $5, passengers = $6, bags = $7,
              sort_order = COALESCE($8, sort_order), active = $9, updated_at = now()
        WHERE id = $1`,
      [id, fields.nameEn, fields.nameAr, fields.textEn, fields.textAr, fields.passengers, fields.bags, fields.sortOrder, fields.active],
    );
    const removed = existing.filter((photo) => !keep.includes(photo.id));
    if (removed.length > 0) await client.query("DELETE FROM vehicle_photos WHERE id = ANY($1)", [removed.map((photo) => photo.id)]);
    for (const [index, photoId] of keep.entries()) {
      await client.query("UPDATE vehicle_photos SET sort_order = $2 WHERE id = $1", [photoId, index]);
    }
    for (const [index, path] of saved.entries()) {
      await client.query("INSERT INTO vehicle_photos (vehicle_id, path, sort_order) VALUES ($1, $2, $3)", [id, path, keep.length + index]);
    }
    await client.query("COMMIT");

    await Promise.all(removed.map((photo) => removeImage(photo.path)));
    const updated = await pool.query("SELECT * FROM vehicles WHERE id = $1", [id]);
    return res.json({ vehicle: toVehicle(updated.rows[0], await photosOf([id])) });
  } catch (error) {
    await client.query("ROLLBACK").catch(() => {});
    await Promise.all(saved.map(removeImage));
    return next(error);
  } finally {
    client.release();
  }
});

router.delete("/:id(\\d+)", async (req, res, next) => {
  try {
    const photos = await photosOf([Number(req.params.id)]);
    const { rowCount } = await pool.query("DELETE FROM vehicles WHERE id = $1", [req.params.id]);
    if (rowCount === 0) return res.status(404).json({ message: "Vehicle not found." });
    await Promise.all(photos.map((photo) => removeImage(photo.path)));
    return res.json({ ok: true });
  } catch (error) {
    return next(error);
  }
});

export default router;
