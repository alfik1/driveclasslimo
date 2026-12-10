// Creates the "driveclasslimo" database in PostgreSQL and saves DATABASE_URL in server/.env
// Usage (inside the server folder):  npm run db:setup -- "YourPostgresPassword"
// Optional: add the user, host and port:  npm run db:setup -- "password" postgres localhost 5432
import fs from "node:fs";
import pg from "pg";

const [password, user = "postgres", host = "localhost", port = "5432"] = process.argv.slice(2);
const name = "driveclasslimo";

if (!password) {
  console.error('Usage: npm run db:setup -- "YourPostgresPassword"');
  process.exit(1);
}
if (!fs.existsSync(".env")) {
  console.error('server/.env not found. Run first:  npm run setup -- "admin@driveclasslimo.com" "YourStrongPassword"');
  process.exit(1);
}

const connection = (database) =>
  `postgresql://${encodeURIComponent(user)}:${encodeURIComponent(password)}@${host}:${port}/${database}`;

const admin = new pg.Client({ connectionString: connection("postgres") });
try {
  await admin.connect();
} catch (error) {
  console.error("Cannot connect to PostgreSQL:", error.message);
  console.error("Check that PostgreSQL is installed and running, and that the password is the one you set during the install.");
  process.exit(1);
}

const exists = await admin.query("SELECT 1 FROM pg_database WHERE datname = $1", [name]);
if (exists.rowCount === 0) {
  await admin.query(`CREATE DATABASE ${name}`);
  console.log(`Database "${name}" created.`);
} else {
  console.log(`Database "${name}" already exists.`);
}
await admin.end();

let env = fs.readFileSync(".env", "utf8");
const line = `DATABASE_URL='${connection(name)}'`;
env = /^DATABASE_URL=.*$/m.test(env) ? env.replace(/^DATABASE_URL=.*$/m, line) : `${env.trimEnd()}\n${line}\n`;
fs.writeFileSync(".env", env);
console.log("DATABASE_URL saved in .env. Now run: npm run dev");
