"use client";

import { useEffect, useRef } from "react";

type Props = {
  title: string;
  message: string;
  confirmLabel?: string;
  busy?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

/** "Are you sure?" popup used before deleting. Esc or a click outside cancels. */
export default function ConfirmDialog({ title, message, confirmLabel = "Yes, delete", busy = false, onConfirm, onCancel }: Props) {
  const cancelRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    cancelRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !busy) onCancel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [busy, onCancel]);

  return (
    <div className="admin-modal-backdrop" onClick={() => !busy && onCancel()}>
      <div className="admin-modal" role="alertdialog" aria-modal="true" aria-labelledby="confirm-title" aria-describedby="confirm-text" onClick={(event) => event.stopPropagation()}>
        <h2 id="confirm-title">{title}</h2>
        <p id="confirm-text">{message}</p>
        <div className="admin-modal-actions">
          <button ref={cancelRef} className="admin-button admin-button-ghost" type="button" onClick={onCancel} disabled={busy}>
            Cancel
          </button>
          <button className="admin-button admin-danger-solid" type="button" onClick={onConfirm} disabled={busy}>
            {busy ? "Deleting…" : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
