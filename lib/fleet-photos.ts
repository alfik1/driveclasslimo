/** Reads the car photos from public/cars. Runs on the server only. */
import { readdirSync } from "node:fs";
import path from "node:path";
import { IMAGES } from "@/constants/images";

const PHOTO = /\.(jpe?g|png|webp|avif)$/i;

/**
 * Addresses of every photo in public/cars/<folder>, sorted by file name (1, 2, ... 10).
 * Add or remove a picture in the folder and the website follows. No code change is needed.
 */
export function getCarPhotos(folder: string): string[] {
  try {
    return readdirSync(path.join(process.cwd(), "public", "cars", folder))
      .filter((file) => PHOTO.test(file))
      .sort((a, b) => a.localeCompare(b, "en", { numeric: true }))
      .map((file) => `/cars/${folder}/${encodeURIComponent(file)}`);
  } catch {
    console.warn(`No photo folder: public/cars/${folder}`);
    return [];
  }
}

/**
 * Turns "folder/file name" into the full address, whatever the file type is:
 * "bussinesssedan/b2" becomes "/cars/bussinesssedan/b2.jpg".
 * Addresses that start with "/" are returned unchanged.
 */
export function resolvePhoto(photo: string): string {
  if (photo.startsWith("/")) return photo;

  const [folder, name] = photo.split("/");
  const match = getCarPhotos(folder).find((address) => {
    const file = decodeURIComponent(address.slice(address.lastIndexOf("/") + 1));
    return path.parse(file).name.toLowerCase() === name.toLowerCase();
  });

  if (match) return match;
  console.warn(`Photo not found: public/cars/${photo}`);
  return IMAGES.heroCar;
}
