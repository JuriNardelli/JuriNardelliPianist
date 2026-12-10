import { VENUES } from "@/lib/site";

/** Two-column list of venues separated by hairlines. */
export function VenueList() {
  return (
    <ul className="grid grid-cols-1 text-[18px] sm:grid-cols-2 sm:gap-x-10">
      {VENUES.map((v, i) => (
        <li
          key={v}
          className={`border-t border-line py-4 ${
            i === VENUES.length - 1 ? "border-b" : ""
          } ${i === VENUES.length - 2 ? "sm:border-b" : ""}`}
        >
          {v}
        </li>
      ))}
    </ul>
  );
}
