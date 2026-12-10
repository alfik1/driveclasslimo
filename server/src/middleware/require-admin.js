import jwt from "jsonwebtoken";
import { config } from "../config.js";

/** Lets the request through only when it carries a valid admin login cookie. */
export function requireAdmin(req, res, next) {
  const token = req.cookies?.[config.cookieName];
  if (!token) return res.status(401).json({ message: "Not signed in." });

  try {
    const payload = jwt.verify(token, config.jwtSecret, { algorithms: ["HS256"] });
    if (payload.role !== "admin") throw new Error("wrong role");
    req.admin = { email: payload.email };
    return next();
  } catch {
    return res.status(401).json({ message: "Session expired. Please sign in again." });
  }
}
