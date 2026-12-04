import { REVIEW } from "@/lib/launch";

// Marks a piece of the site that is waiting on something. Visible in review
// mode only. In production it renders its fallback, or nothing.
export function Placeholder({
  owed,
  fallback = null,
  inline = false,
  dark = false,
}: {
  owed: string;
  fallback?: React.ReactNode;
  inline?: boolean;
  dark?: boolean;
}) {
  if (!REVIEW) return <>{fallback}</>;

  const Tag = inline ? "span" : "div";

  return (
    <Tag
      className={`${inline ? "inline-block" : "block"} border border-dashed px-[10px] py-[6px] font-mono text-[10.5px] uppercase leading-[1.5] tracking-[0.08em] ${
        dark
          ? "border-[var(--bs-warn)] bg-transparent text-[#e0a44d]"
          : "border-[var(--bs-warn)] bg-[var(--bs-warn-soft)] text-[var(--bs-warn)]"
      }`}
    >
      Placeholder · {owed}
    </Tag>
  );
}
