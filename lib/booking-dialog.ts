/** Opens the full-screen booking panel that is placed once in the page layout. */
export const BOOKING_DIALOG_ID = "booking-dialog";

/** Returns false when the panel is not on the page, so the link can open the booking page instead. */
export function openBooking(): boolean {
  const dialog = document.getElementById(BOOKING_DIALOG_ID);
  if (!(dialog instanceof HTMLDialogElement)) return false;
  if (!dialog.open) dialog.showModal();
  return true;
}
