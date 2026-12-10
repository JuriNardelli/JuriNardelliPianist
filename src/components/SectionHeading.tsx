/** Roman numeral + small uppercase label, used above every section heading. */
export function SectionLabel({
  numeral,
  label,
  onPaper = false,
}: {
  numeral?: string;
  label: string;
  onPaper?: boolean;
}) {
  return (
    <div>
      {numeral && (
        <p className={`numeral ${onPaper ? "text-paper-accent" : "text-brass-light"}`}>
          {numeral}
        </p>
      )}
      <p
        className={`label ${numeral ? "mt-2.5" : ""} ${
          onPaper ? "text-paper-muted" : "text-muted"
        }`}
      >
        {label}
      </p>
    </div>
  );
}
