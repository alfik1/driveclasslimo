import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import multer from "multer";
import { config } from "../config.js";


/** Reads the fleet form: up to 10 photos (5 MB each) and the text fields */
export const uploadPhotos = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 10, fieldSize: 500 * 1024 },
}).array("photos", 10);

/** Reads the blog form: one photo (up to 5 MB) and the text fields */
export const uploadForm = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 1, fieldSize: 500 * 1024 },
}).single("image");

/** Checks the real file type from its first bytes (not the file name) */
function detectType(buffer) {
  if (buffer.length > 12 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) return "jpg";
  if (buffer.length > 12 && buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "png";
  if (buffer.length > 12 && buffer.subarray(0, 4).toString() === "RIFF" && buffer.subarray(8, 12).toString() === "WEBP") return "webp";
  return null;
}

/** Saves an uploaded photo and returns its address, for example /uploads/blog/ab12.jpg */
export async function saveImage(file, folder = "blog") {
  const type = detectType(file.buffer);
  if (!type) throw Object.assign(new Error("Use a JPG, PNG or WebP photo."), { status: 400 });
  const dir = path.join(config.uploadsDir, folder);
  await fs.mkdir(dir, { recursive: true });
  const name = `${crypto.randomBytes(12).toString("hex")}.${type}`;
  await fs.writeFile(path.join(dir, name), file.buffer);
  return `/uploads/${folder}/${name}`;
}

/** Deletes a photo that was saved by saveImage. Ignores anything else. */
export async function removeImage(address) {
  if (!address || !/^\/uploads\/(blog|fleet)\/[a-f0-9]+\.(jpg|png|webp)$/.test(address)) return;
  await fs.rm(path.join(config.uploadsDir, address.replace("/uploads/", "")), { force: true });
}
