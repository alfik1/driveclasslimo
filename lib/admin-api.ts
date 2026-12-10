import { ADMIN_API_URL } from "@/constants/admin";

export type AdminUser = { email: string };

export type PostLang = "en" | "ar";
export type PostStatus = "draft" | "published";
export type AdminPost = {
  id: number;
  lang: PostLang;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string | null;
  status: PostStatus;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
};
export type AdminVehicle = {
  id: number;
  nameEn: string;
  nameAr: string;
  textEn: string;
  textAr: string;
  passengers: number;
  bags: number;
  sortOrder: number;
  active: boolean;
  updatedAt: string;
  photos: { id: number; path: string }[];
};
export type BlogHeader = { headerTitle: string; headerText: string };

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

/** Calls the Node.js API. The login cookie is sent and received automatically. */
async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${ADMIN_API_URL}${path}`, {
      ...init,
      credentials: "include",
      // A form with a photo sets its own Content-Type
      headers: init.body instanceof FormData ? init.headers : { "Content-Type": "application/json", ...init.headers },
    });
  } catch {
    throw new ApiError("Cannot reach the server. Please try again.", 0);
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new ApiError(data.message ?? "Something went wrong.", response.status);
  }
  return data as T;
}

export const adminApi = {
  login: (email: string, password: string) =>
    request<{ admin: AdminUser }>("/api/admin/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),
  me: () => request<{ admin: AdminUser }>("/api/admin/auth/me"),
  logout: () => request<{ ok: boolean }>("/api/admin/auth/logout", { method: "POST" }),

  blogList: () => request<{ posts: AdminPost[] }>("/api/admin/blog"),
  blogGet: (id: string) => request<{ post: AdminPost }>(`/api/admin/blog/${id}`),
  blogCreate: (form: FormData) => request<{ post: AdminPost }>("/api/admin/blog", { method: "POST", body: form }),
  blogUpdate: (id: string, form: FormData) => request<{ post: AdminPost }>(`/api/admin/blog/${id}`, { method: "PUT", body: form }),
  blogDelete: (id: number) => request<{ ok: boolean }>(`/api/admin/blog/${id}`, { method: "DELETE" }),
  fleetList: () => request<{ vehicles: AdminVehicle[] }>("/api/admin/fleet"),
  fleetGet: (id: string) => request<{ vehicle: AdminVehicle }>(`/api/admin/fleet/${id}`),
  fleetCreate: (form: FormData) => request<{ vehicle: AdminVehicle }>("/api/admin/fleet", { method: "POST", body: form }),
  fleetUpdate: (id: string, form: FormData) => request<{ vehicle: AdminVehicle }>(`/api/admin/fleet/${id}`, { method: "PUT", body: form }),
  fleetDelete: (id: number) => request<{ ok: boolean }>(`/api/admin/fleet/${id}`, { method: "DELETE" }),
  blogSettings: () => request<{ settings: Partial<Record<PostLang, BlogHeader>> }>("/api/admin/blog/settings"),
  blogSaveSettings: (lang: PostLang, header: BlogHeader) =>
    request<{ settings: BlogHeader }>(`/api/admin/blog/settings/${lang}`, { method: "PUT", body: JSON.stringify(header) }),
};
