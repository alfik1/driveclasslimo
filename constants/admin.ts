/** Admin panel settings: where the Node.js API runs and the admin page paths. */
export const ADMIN_API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

export const ADMIN_ROUTES = {
  login: "/admin/login",
  home: "/admin",
} as const;

/** Full address of a photo uploaded in the admin panel, for example "/uploads/blog/ab12.jpg" */
export const uploadUrl = (path: string) => `${ADMIN_API_URL}${path}`;
