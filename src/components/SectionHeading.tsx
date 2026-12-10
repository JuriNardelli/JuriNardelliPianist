/** Small label set above a section heading. */
export function SectionLabel({
  label,
  onPaper = false,
}: {
  label: string;
  onPaper?: boolean;
}) {
  return (
    <p className={`label ${onPaper ? "text-paper-accent" : "text-brass-light"}`}>
      {label}
    </p>
  );
}
