import "dotenv/config";
import path from "node:path";
import { fileURLToPath } from "node:url";

const required = ["JWT_SECRET", "ADMIN_EMAIL", "ADMIN_PASSWORD_HASH"];
const missing = required.filter((key) => !process.env[key]);

if (missing.length > 0) {
  console.error(`Missing in .env: ${missing.join(", ")}`);
  console.error('Run:  npm run setup -- "admin@example.com" "YourStrongPassword"');
  process.exit(1);
}

if (!process.env.DATABASE_URL) {
  console.error("Missing DATABASE_URL in .env.");
  console.error('Run:  npm run db:setup -- "YourPostgresPassword"');
  process.exit(1);
}

export const config = {
  port: Number(process.env.PORT) || 5000,
  production: process.env.NODE_ENV === "production",
  /** Websites allowed to call this API, separated by commas */
  clientUrls: (process.env.CLIENT_URL || "http://localhost:3000")
    .split(",")
    .map((url) => url.trim())
    .filter(Boolean),
  databaseUrl: process.env.DATABASE_URL,
  /** Uploaded photos are saved here and served at /uploads */
  uploadsDir: path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../uploads"),
  jwtSecret: process.env.JWT_SECRET,
  admin: {
    email: process.env.ADMIN_EMAIL.trim().toLowerCase(),
    passwordHash: process.env.ADMIN_PASSWORD_HASH,
  },
  cookieName: "dcl_admin",
  sessionHours: 8,
};
