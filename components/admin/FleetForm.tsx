"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { uploadUrl } from "@/constants/admin";
import { adminApi } from "@/lib/admin-api";

type SavedPhoto = { id: number; path: string };

const MAX_PHOTOS = 10;

/** The same form adds a new vehicle (no id in the address) or edits one (/admin/fleet/3). */
export default function FleetForm() {
  const router = useRouter();
  const { id } = useParams<{ id?: string }>();
  const editing = Boolean(id);

  const [nameEn, setNameEn] = useState("");
  const [nameAr, setNameAr] = useState("");
  const [textEn, setTextEn] = useState("");
  const [textAr, setTextAr] = useState("");
  const [passengers, setPassengers] = useState("3");
  const [bags, setBags] = useState("2");
  const [sortOrder, setSortOrder] = useState("");
  const [active, setActive] = useState(true);
  const [saved, setSaved] = useState<SavedPhoto[]>([]);
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(editing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) return;
    adminApi
      .fleetGet(id)
      .then(({ vehicle }) => {
        setNameEn(vehicle.nameEn);
        setNameAr(vehicle.nameAr);
        setTextEn(vehicle.textEn);
        setTextAr(vehicle.textAr);
        setPassengers(String(vehicle.passengers));
        setBags(String(vehicle.bags));
        setSortOrder(String(vehicle.sortOrder));
        setActive(vehicle.active);
        setSaved(vehicle.photos);
      })
      .catch((caught: Error) => setError(caught.message))
      .finally(() => setLoading(false));
  }, [id]);

  // Preview addresses of the chosen files, released when the list changes
  const previews = useMemo(() => files.map((file) => URL.createObjectURL(file)), [files]);
  useEffect(() => () => previews.forEach((url) => URL.revokeObjectURL(url)), [previews]);

  const total = saved.length + files.length;

  function addFiles(list: FileList | null) {
    if (!list) return;
    const next = [...files, ...Array.from(list)].slice(0, MAX_PHOTOS - saved.length);
    setFiles(next);
  }

  const makeFirst = (index: number) => setSaved((current) => [current[index], ...current.filter((_, position) => position !== index)]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;
    setError("");
    setSaving(true);

    const form = new FormData();
    form.set("nameEn", nameEn);
    form.set("nameAr", nameAr);
    form.set("textEn", textEn);
    form.set("textAr", textAr);
    form.set("passengers", passengers);
    form.set("bags", bags);
    form.set("sortOrder", sortOrder);
    form.set("active", active ? "1" : "0");
    form.set("keepPhotos", JSON.stringify(saved.map((photo) => photo.id)));
    for (const file of files) form.append("photos", file);

    try {
      if (id) await adminApi.fleetUpdate(id, form);
      else await adminApi.fleetCreate(form);
      router.push("/admin/fleet");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Something went wrong.");
      setSaving(false);
    }
  }

  return (
    <AdminShell title={editing ? "Edit vehicle" : "New vehicle"}>
      {loading ? (
        <p className="admin-muted">Loading…</p>
      ) : (
        <form className="admin-form-wide" onSubmit={submit}>
          <fieldset className="admin-panel">
            <legend>English (shows on /fleet)</legend>
            <label className="admin-field">
              <span>Vehicle name</span>
              <input value={nameEn} onChange={(event) => setNameEn(event.target.value)} maxLength={120} required />
            </label>
            <label className="admin-field">
              <span>Short description</span>
              <textarea value={textEn} onChange={(event) => setTextEn(event.target.value)} maxLength={600} rows={3} />
            </label>
          </fieldset>

          <fieldset className="admin-panel">
            <legend>Arabic (shows on /ar/fleet)</legend>
            <label className="admin-field">
              <span>Vehicle name</span>
              <input value={nameAr} onChange={(event) => setNameAr(event.target.value)} maxLength={120} dir="rtl" />
            </label>
            <label className="admin-field">
              <span>Short description</span>
              <textarea value={textAr} onChange={(event) => setTextAr(event.target.value)} maxLength={600} rows={3} dir="rtl" />
              <small>If you leave the Arabic empty, the English text is shown on the Arabic page.</small>
            </label>
          </fieldset>

          <div className="admin-panel">
            <div className="admin-two">
              <label className="admin-field">
                <span>Passengers</span>
                <input type="number" min={1} max={60} value={passengers} onChange={(event) => setPassengers(event.target.value)} required />
              </label>
              <label className="admin-field">
                <span>Bags</span>
                <input type="number" min={0} max={60} value={bags} onChange={(event) => setBags(event.target.value)} required />
              </label>
              <label className="admin-field">
                <span>Position in the list (1 = first)</span>
                <input type="number" min={0} max={9999} value={sortOrder} onChange={(event) => setSortOrder(event.target.value)} placeholder="empty = last" />
              </label>
              <label className="admin-field">
                <span>Show on the website</span>
                <select value={active ? "1" : "0"} onChange={(event) => setActive(event.target.value === "1")}>
                  <option value="1">Yes, shown</option>
                  <option value="0">No, hidden</option>
                </select>
              </label>
            </div>
          </div>

          <div className="admin-panel">
            <div className="admin-field">
              <span>
                Photos ({total} of {MAX_PHOTOS}). The first photo is the main one.
              </span>
              <div className="admin-photos">
                {saved.map((photo, index) => (
                  <figure key={photo.id} className="admin-photo">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={uploadUrl(photo.path)} alt="" />
                    {index === 0 && <figcaption>Main</figcaption>}
                    <div>
                      {index > 0 && (
                        <button type="button" onClick={() => makeFirst(index)}>
                          Make main
                        </button>
                      )}
                      <button type="button" onClick={() => setSaved((current) => current.filter((item) => item.id !== photo.id))}>
                        Remove
                      </button>
                    </div>
                  </figure>
                ))}
                {files.map((file, index) => (
                  <figure key={`${file.name}-${index}`} className="admin-photo">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={previews[index]} alt="" />
                    <figcaption>{saved.length === 0 && index === 0 ? "Main (new)" : "New"}</figcaption>
                    <div>
                      <button type="button" onClick={() => setFiles((current) => current.filter((_, position) => position !== index))}>
                        Remove
                      </button>
                    </div>
                  </figure>
                ))}
              </div>
              {total < MAX_PHOTOS && (
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  value=""
                  onChange={(event) => addFiles(event.target.files)}
                />
              )}
              <small>JPG, PNG or WebP, up to 5 MB each. You can choose several photos at once.</small>
            </div>
          </div>

          {error && <p className="admin-error">{error}</p>}

          <div className="admin-actions">
            <button className="admin-button" type="submit" disabled={saving}>
              {saving ? "Saving…" : editing ? "Save changes" : "Add vehicle"}
            </button>
            <button className="admin-button admin-button-ghost" type="button" onClick={() => router.push("/admin/fleet")}>
              Cancel
            </button>
          </div>
        </form>
      )}
    </AdminShell>
  );
}
