// Copies the 7 cars that are now in the website code (names, texts, photos) into the database,
// so you can edit them in the admin panel. Safe to run again: it does nothing if cars already exist.
// Usage (inside the server folder):  npm run fleet:import
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { config } from "../src/config.js";
import { pool, prepareDatabase } from "../src/db.js";

const cars = [
 {
  "folder": "standerdsedan",
  "passengers": 3,
  "bags": 2,
  "nameEn": "Standard sedan",
  "textEn": "A practical, comfortable car for airport transfers and city rides.",
  "nameAr": "سيدان عادية",
  "textAr": "سيارة عملية ومريحة لتوصيل المطار والتنقل داخل المدينة."
 },
 {
  "folder": "bussinesssedan",
  "passengers": 3,
  "bags": 2,
  "nameEn": "Business sedan",
  "textEn": "A comfortable choice for business meetings and company guests.",
  "nameAr": "سيدان رجال الأعمال",
  "textAr": "خيار مريح لاجتماعات العمل وضيوف الشركات."
 },
 {
  "folder": "luxurysedan",
  "passengers": 3,
  "bags": 3,
  "nameEn": "Luxury sedan",
  "textEn": "Extra comfort for executives and VIP travel.",
  "nameAr": "سيدان فاخرة",
  "textAr": "راحة إضافية للتنفيذيين وكبار الشخصيات."
 },
 {
  "folder": "luxurysuv",
  "passengers": 6,
  "bags": 4,
  "nameEn": "Luxury SUV",
  "textEn": "Premium space for families, VIP guests and long journeys.",
  "nameAr": "دفع رباعي فاخرة",
  "textAr": "مساحة فاخرة للعائلات وكبار الضيوف والرحلات الطويلة."
 },
 {
  "folder": "gmc",
  "passengers": 6,
  "bags": 5,
  "nameEn": "GMC",
  "textEn": "Roomy GMC vehicles for families, luggage and GCC road transfers.",
  "nameAr": "جي إم سي",
  "textAr": "سيارات GMC واسعة للعائلة والأمتعة ورحلات الخليج البرية."
 },
 {
  "folder": "minivan",
  "passengers": 7,
  "bags": 5,
  "nameEn": "Minivan",
  "textEn": "Room for families and small groups travelling together.",
  "nameAr": "ميني فان",
  "textAr": "تتسع للعائلات والمجموعات الصغيرة المسافرة معاً."
 },
 {
  "folder": "luxuryminivan",
  "passengers": 7,
  "bags": 7,
  "nameEn": "Luxury minivan",
  "textEn": "Premium van travel for delegations and VIP groups.",
  "nameAr": "ميني فان فاخرة",
  "textAr": "سفر فاخر للوفود ومجموعات كبار الشخصيات."
 }
];

const PHOTO = /\.(jpe?g|png|webp)$/i;
const photosFolder = path.resolve(config.uploadsDir, "../../public/cars");
const target = path.join(config.uploadsDir, "fleet");

await prepareDatabase();
const { rows } = await pool.query("SELECT COUNT(*)::int AS total FROM vehicles");
if (rows[0].total > 0) {
  console.log(`The database already has ${rows[0].total} vehicle(s). Nothing imported.`);
  await pool.end();
  process.exit(0);
}

fs.mkdirSync(target, { recursive: true });
let order = 1;
for (const car of cars) {
  const inserted = await pool.query(
    `INSERT INTO vehicles (name_en, name_ar, text_en, text_ar, passengers, bags, sort_order)
     VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id`,
    [car.nameEn, car.nameAr, car.textEn, car.textAr, car.passengers, car.bags, order++],
  );
  const folder = path.join(photosFolder, car.folder);
  const files = fs.existsSync(folder)
    ? fs.readdirSync(folder).filter((file) => PHOTO.test(file)).sort((a, b) => a.localeCompare(b, "en", { numeric: true }))
    : [];
  if (files.length === 0) console.warn(`No photos found in ${folder}`);

  let position = 0;
  for (const file of files) {
    const extension = path.extname(file).toLowerCase().replace(".jpeg", ".jpg");
    const name = `${crypto.randomBytes(12).toString("hex")}${extension}`;
    fs.copyFileSync(path.join(folder, file), path.join(target, name));
    await pool.query("INSERT INTO vehicle_photos (vehicle_id, path, sort_order) VALUES ($1, $2, $3)", [
      inserted.rows[0].id,
      `/uploads/fleet/${name}`,
      position++,
    ]);
  }
  console.log(`Imported ${car.nameEn} with ${files.length} photo(s)`);
}
await pool.end();
console.log("Done. Open the admin panel: Fleet.");
