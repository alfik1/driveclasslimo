// Creates server/.env with your admin email, a hashed password and a random secret.
// Usage (inside the server folder):  npm run setup -- "admin@example.com" "YourStrongPassword"
import bcrypt from "bcryptjs";
import crypto from "node:crypto";
import fs from "node:fs";

const [email, password] = process.argv.slice(2);

if (!email || !password) {
  console.error('Usage: npm run setup -- "admin@example.com" "YourStrongPassword"');
  process.exit(1);
}
if (password.length < 8) {
  console.error("Use a password with at least 8 characters.");
  process.exit(1);
}
if (fs.existsSync(".env")) {
  console.error(".env already exists. Delete it first if you want to create a new one.");
  process.exit(1);
}

const hash = bcrypt.hashSync(password, 12);
const secret = crypto.randomBytes(48).toString("hex");

fs.writeFileSync(
  ".env",
  [
    "PORT=5000",
    "CLIENT_URL=http://localhost:3000",
    "NODE_ENV=development",
    `JWT_SECRET=${secret}`,
    `ADMIN_EMAIL=${email.trim().toLowerCase()}`,
    `ADMIN_PASSWORD_HASH='${hash}'`,
    "",
  ].join("\n"),
);
console.log(".env created for", email.trim().toLowerCase());
