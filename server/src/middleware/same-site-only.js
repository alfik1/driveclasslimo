import { config } from "../config.js";

/** Blocks changes that come from a website that is not ours */
export function sameSiteOnly(req, res, next) {
  if (["GET", "HEAD", "OPTIONS"].includes(req.method)) return next();
  const origin = req.get("origin");
  if (origin && !config.clientUrls.includes(origin)) {
    return res.status(403).json({ message: "Request not allowed." });
  }
  return next();
}
