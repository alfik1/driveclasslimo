import { Router } from "express";
import { pool } from "../db.js";

const router = Router();

/** The fleet shown on the website: active vehicles in the chosen order, text in the page language */
router.get("/", async (req, res, next) => {
  try {
    const lang = req.query.lang === "ar" ? "ar" : "en";
    const vehicles = await pool.query("SELECT * FROM vehicles WHERE active ORDER BY sort_order, id");
    const photos = await pool.query(
      "SELECT vehicle_id, path FROM vehicle_photos WHERE vehicle_id = ANY($1) ORDER BY sort_order, id",
      [vehicles.rows.map((row) => row.id)],
    );
    res.json({
      vehicles: vehicles.rows.map((row) => ({
        id: row.id,
        title: (lang === "ar" && row.name_ar) || row.name_en,
        text: (lang === "ar" && row.text_ar) || row.text_en,
        passengers: row.passengers,
        bags: row.bags,
        photos: photos.rows.filter((photo) => photo.vehicle_id === row.id).map((photo) => photo.path),
      })),
    });
  } catch (error) {
    next(error);
  }
});

export default router;
