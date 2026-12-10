"use client";

import { useEffect, useState, type FormEvent } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { adminApi, type BlogHeader, type PostLang } from "@/lib/admin-api";

const LANGS: { id: PostLang; label: string }[] = [
  { id: "en", label: "English (/blog)" },
  { id: "ar", label: "Arabic (/ar/blog)" },
];

/** Title and text at the top of the blog page, one per language. */
export default function BlogHeaderForm() {
  const [values, setValues] = useState<Record<PostLang, BlogHeader>>({
    en: { headerTitle: "", headerText: "" },
    ar: { headerTitle: "", headerText: "" },
  });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    adminApi
      .blogSettings()
      .then(({ settings }) =>
        setValues((current) => ({ en: settings.en ?? current.en, ar: settings.ar ?? current.ar })),
      )
      .catch((caught: Error) => setError(caught.message))
      .finally(() => setLoading(false));
  }, []);

  const change = (lang: PostLang, key: keyof BlogHeader, value: string) =>
    setValues((current) => ({ ...current, [lang]: { ...current[lang], [key]: value } }));

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;
    setSaving(true);
    setError("");
    setMessage("");
    try {
      await Promise.all(LANGS.map(({ id }) => adminApi.blogSaveSettings(id, values[id])));
      setMessage("Saved. The blog page updates within about 30 seconds.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Something went wrong.");
    }
    setSaving(false);
  }

  return (
    <AdminShell title="Blog page header">
      {loading ? (
        <p className="admin-muted">Loading…</p>
      ) : (
        <form className="admin-form-wide" onSubmit={submit}>
          {LANGS.map(({ id, label }) => (
            <fieldset key={id} className="admin-panel">
              <legend>{label}</legend>
              <label className="admin-field">
                <span>Header title</span>
                <input value={values[id].headerTitle} onChange={(event) => change(id, "headerTitle", event.target.value)} maxLength={120} required dir="auto" />
              </label>
              <label className="admin-field">
                <span>Header text</span>
                <textarea value={values[id].headerText} onChange={(event) => change(id, "headerText", event.target.value)} maxLength={400} rows={3} dir="auto" />
              </label>
            </fieldset>
          ))}
          {error && <p className="admin-error">{error}</p>}
          {message && <p className="admin-ok">{message}</p>}
          <div className="admin-actions">
            <button className="admin-button" type="submit" disabled={saving}>
              {saving ? "Saving…" : "Save header"}
            </button>
          </div>
        </form>
      )}
    </AdminShell>
  );
}
