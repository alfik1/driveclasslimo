/** Yellow number-plate label: the signature detail of the design. */
export default function PlateTag({ top, main }: { top: string; main: string }) {
  return (
    <p className="plate-tag-plate">
      <span className="plate-tag-side" aria-hidden="true">
        KSA
      </span>
      <span className="plate-tag-body">
        <span className="plate-tag-top">{top}</span>
        <span className="display plate-tag-main">{main}</span>
      </span>
    </p>
  );
}
