"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { uploadUrl } from "@/constants/admin";
import { adminApi, type PostLang, type PostStatus } from "@/lib/admin-api";

/** The same form creates a new post (no id in the address) or edits one (/admin/blog/5). */
export default function PostForm() {
  const router = useRouter();
  const { id } = useParams<{ id?: string }>();
  const editing = Boolean(id);

  const [lang, setLang] = useState<PostLang>("en");
  const [status, setStatus] = useState<PostStatus>("published");
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [savedImage, setSavedImage] = useState<string | null>(null);
  const [removeImage, setRemoveImage] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(editing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;
    adminApi
      .blogGet(id)
      .then(({ post }) => {
        setLang(post.lang);
        setStatus(post.status);
        setTitle(post.title);
        setSlug(post.slug);
        setExcerpt(post.excerpt);
        setContent(post.content);
        setSavedImage(post.image);
      })
      .catch((caught: Error) => setError(caught.message))
      .finally(() => setLoading(false));
  }, [id]);

  // Preview address of the chosen photo, created while rendering and released when it changes
  const preview = useMemo(() => (file ? URL.createObjectURL(file) : ""), [file]);
  useEffect(() => () => (preview ? URL.revokeObjectURL(preview) : undefined), [preview]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;
    setError("");
    setSaving(true);

    const form = new FormData();
    form.set("lang", lang);
    form.set("status", status);
    form.set("title", title);
    form.set("slug", slug);
    form.set("excerpt", excerpt);
    form.set("content", content);
    if (file) form.set("image", file);
    if (removeImage) form.set("removeImage", "1");

    try {
      if (id) await adminApi.blogUpdate(id, form);
      else await adminApi.blogCreate(form);
      router.push("/admin/blog");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Something went wrong.");
      setSaving(false);
    }
  }

  const shownImage = preview || (savedImage && !removeImage ? uploadUrl(savedImage) : "");

  return (
    <AdminShell title={editing ? "Edit post" : "New post"}>
      {loading ? (
        <p className="admin-muted">Loading…</p>
      ) : (
        <form className="admin-panel admin-form-wide" onSubmit={submit}>
          <div className="admin-two">
            <label className="admin-field">
              <span>Language of this post</span>
              <select value={lang} onChange={(event) => setLang(event.target.value as PostLang)}>
                <option value="en">English (shows on /blog)</option>
                <option value="ar">Arabic (shows on /ar/blog)</option>
              </select>
            </label>
            <label className="admin-field">
              <span>Status</span>
              <select value={status} onChange={(event) => setStatus(event.target.value as PostStatus)}>
                <option value="published">Published (visible on the website)</option>
                <option value="draft">Draft (hidden)</option>
              </select>
            </label>
          </div>

          <label className="admin-field">
            <span>Title</span>
            <input value={title} onChange={(event) => setTitle(event.target.value)} maxLength={200} required dir="auto" />
          </label>

          <label className="admin-field">
            <span>Short summary (shown on the blog page card)</span>
            <textarea value={excerpt} onChange={(event) => setExcerpt(event.target.value)} maxLength={400} rows={3} dir="auto" />
          </label>

          <div className="admin-field">
            <span>Photo (JPG, PNG or WebP, up to 5 MB)</span>
            {shownImage && (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="admin-preview" src={shownImage} alt="Photo preview" />
            )}
            <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => setFile(event.target.files?.[0] ?? null)} />
            {savedImage && !file && (
              <label className="admin-check">
                <input type="checkbox" checked={removeImage} onChange={(event) => setRemoveImage(event.target.checked)} />
                Remove the current photo
              </label>
            )}
          </div>

          <label className="admin-field">
            <span>Content</span>
            <textarea value={content} onChange={(event) => setContent(event.target.value)} rows={14} required dir="auto" />
            <small>Leave an empty line between paragraphs. Start a line with “## ” to make a sub heading.</small>
          </label>

          <label className="admin-field">
            <span>Web address (optional)</span>
            <input value={slug} onChange={(event) => setSlug(event.target.value)} maxLength={80} placeholder="made from the title if empty, e.g. riyadh-airport-guide" dir="ltr" />
          </label>

          {error && <p className="admin-error">{error}</p>}

          <div className="admin-actions">
            <button className="admin-button" type="submit" disabled={saving}>
              {saving ? "Saving…" : editing ? "Save changes" : "Publish post"}
            </button>
            <button className="admin-button admin-button-ghost" type="button" onClick={() => router.push("/admin/blog")}>
              Cancel
            </button>
          </div>
        </form>
      )}
    </AdminShell>
  );
}
