import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import { config } from "./config.js";
import { pool, prepareDatabase } from "./db.js";
import blogAdminRoutes from "./routes/blog-admin.js";
import blogPublicRoutes from "./routes/blog-public.js";
import fleetAdminRoutes from "./routes/fleet-admin.js";
import fleetPublicRoutes from "./routes/fleet-public.js";
import authRoutes from "./routes/auth.js";

const app = express();

app.disable("x-powered-by");
// Photos must be allowed to load on the website, which runs on another address
app.use("/uploads", helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }), express.static(config.uploadsDir, { maxAge: "7d", index: false }));
app.use(helmet());
app.use(
  cors({
    origin: config.clientUrls,
    credentials: true,
  }),
);
app.use(express.json({ limit: "20kb" }));
app.use(cookieParser());

app.get("/api/health", (_req, res) => res.json({ ok: true }));
app.use("/api/admin/auth", authRoutes);
app.use("/api/admin/blog", blogAdminRoutes);
app.use("/api/blog", blogPublicRoutes);
app.use("/api/admin/fleet", fleetAdminRoutes);
app.use("/api/fleet", fleetPublicRoutes);

app.use((_req, res) => res.status(404).json({ message: "Not found." }));

// eslint-disable-next-line no-unused-vars
app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(error.status || 500).json({ message: error.status ? error.message : "Something went wrong." });
});

try {
  await prepareDatabase();
} catch (error) {
  console.error("Cannot connect to PostgreSQL:", error.message);
  console.error('Check that PostgreSQL is running, then run:  npm run db:setup -- "YourPostgresPassword"');
  await pool.end().catch(() => {});
  process.exit(1);
}

app.listen(config.port, () => {
  console.log(`API running on http://localhost:${config.port}`);
});
