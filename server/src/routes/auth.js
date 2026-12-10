import bcrypt from "bcryptjs";
import { Router } from "express";
import rateLimit from "express-rate-limit";
import jwt from "jsonwebtoken";
import { config } from "../config.js";
import { requireAdmin } from "../middleware/require-admin.js";

const router = Router();

const cookieOptions = {
  httpOnly: true,
  secure: config.production,
  sameSite: "lax",
  path: "/",
};

/** Maximum 10 sign-in attempts every 15 minutes from one address */
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many attempts. Please try again in 15 minutes." },
});

// A real hash to compare against when the email is wrong, so both cases take the same time.
const dummyHash = bcrypt.hashSync("not-the-password", 12);

router.post("/login", loginLimiter, async (req, res) => {
  const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
  const password = typeof req.body?.password === "string" ? req.body.password : "";

  if (!email || !password || email.length > 200 || password.length > 200) {
    return res.status(400).json({ message: "Enter your email and password." });
  }

  const emailMatches = email === config.admin.email;
  const passwordMatches = await bcrypt.compare(password, emailMatches ? config.admin.passwordHash : dummyHash);

  if (!emailMatches || !passwordMatches) {
    return res.status(401).json({ message: "Email or password is not correct." });
  }

  const token = jwt.sign({ role: "admin", email }, config.jwtSecret, {
    algorithm: "HS256",
    expiresIn: `${config.sessionHours}h`,
  });

  res.cookie(config.cookieName, token, { ...cookieOptions, maxAge: config.sessionHours * 60 * 60 * 1000 });
  return res.json({ admin: { email } });
});

router.post("/logout", (_req, res) => {
  res.clearCookie(config.cookieName, cookieOptions);
  res.json({ ok: true });
});

router.get("/me", requireAdmin, (req, res) => {
  res.json({ admin: req.admin });
});

export default router;
