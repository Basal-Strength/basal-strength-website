import { REVIEW } from "@/lib/launch";

// Shown on review copies only, never on the live site.
export function ReviewBanner() {
  if (!REVIEW) return null;

  return (
    <div className="bg-[var(--bs-warn-soft)] px-4 py-[7px] text-center font-mono text-[10.5px] uppercase tracking-[0.1em] text-[var(--bs-warn)]">
      Review copy · not the live site · dashed boxes mark what is still owed
    </div>
  );
}
