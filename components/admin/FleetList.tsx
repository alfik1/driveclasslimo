"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import { uploadUrl } from "@/constants/admin";
import { adminApi, type AdminVehicle } from "@/lib/admin-api";

/** All cars of the fleet with edit and delete. */
export default function FleetList() {
  const [vehicles, setVehicles] = useState<AdminVehicle[] | null>(null);
  const [error, setError] = useState("");
  const [target, setTarget] = useState<AdminVehicle | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    adminApi
      .fleetList()
      .then((data) => setVehicles(data.vehicles))
      .catch((caught: Error) => setError(caught.message));
  }, []);

  async function confirmDelete() {
    if (!target) return;
    setDeleting(true);
    try {
      await adminApi.fleetDelete(target.id);
      setVehicles((current) => current?.filter((item) => item.id !== target.id) ?? null);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Something went wrong.");
    }
    setDeleting(false);
    setTarget(null);
  }

  return (
    <AdminShell title="Our fleet">
      <div className="admin-bar">
        <p>{vehicles ? `${vehicles.length} vehicle${vehicles.length === 1 ? "" : "s"}` : ""}</p>
        <Link className="admin-button" href="/admin/fleet/new">
          + New vehicle
        </Link>
      </div>
      {error && <p className="admin-error">{error}</p>}
      {vehicles && vehicles.length === 0 && (
        <p className="admin-empty">
          No vehicles saved yet, so the website shows its built-in fleet. Click “New vehicle”, or run <code>npm run fleet:import</code> in the server folder to bring
          the current cars here.
        </p>
      )}
      {vehicles && vehicles.length > 0 && (
        <ul className="admin-rows">
          {vehicles.map((vehicle) => (
            <li key={vehicle.id} className="admin-row">
              <span className="admin-thumb">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {vehicle.photos[0] ? <img src={uploadUrl(vehicle.photos[0].path)} alt="" /> : null}
              </span>
              <span className="admin-row-main">
                <strong>{vehicle.nameEn}</strong>
                <span>
                  <em className="admin-badge">Order {vehicle.sortOrder}</em>
                  <em className="admin-badge" data-status={vehicle.active ? "published" : "draft"}>
                    {vehicle.active ? "Shown" : "Hidden"}
                  </em>
                  <span className="admin-muted">
                    {vehicle.passengers} passengers · {vehicle.bags} bags · {vehicle.photos.length} photo{vehicle.photos.length === 1 ? "" : "s"}
                  </span>
                </span>
              </span>
              <span className="admin-row-actions">
                <Link className="admin-button admin-button-small" href={`/admin/fleet/${vehicle.id}`}>
                  Edit
                </Link>
                <button className="admin-button admin-button-small admin-danger" type="button" onClick={() => setTarget(vehicle)}>
                  Delete
                </button>
              </span>
            </li>
          ))}
        </ul>
      )}
      {target && (
        <ConfirmDialog
          title="Delete this vehicle?"
          message={`Are you sure you want to delete "${target.nameEn}"? Its photos will be deleted too. This cannot be undone.`}
          busy={deleting}
          onConfirm={confirmDelete}
          onCancel={() => setTarget(null)}
        />
      )}
    </AdminShell>
  );
}
