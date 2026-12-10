/** Web address part of a post title: "My Trip to Doha" -> "my-trip-to-doha". Arabic titles get a number. */
export function makeSlug(text) {
  const slug = String(text || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/g, "");
  return slug || `post-${Date.now().toString(36)}`;
}
