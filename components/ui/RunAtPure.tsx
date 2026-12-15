import Image from "next/image";

// The PURE Yoga and Basal Strength lockup from the co-branded flyers, to show
// where the Baseline is run. The lockup is light, so on a light page it sits
// on its own dark panel.
export function RunAtPure({
  caption = "Run at the Body Lab in PURE Yoga",
  panel = false,
  className = "",
}: {
  caption?: string;
  panel?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-wrap items-center gap-x-5 gap-y-3 ${
        panel ? "bg-[var(--bs-ink)] px-[22px] py-[18px]" : ""
      } ${className}`}
    >
      <Image
        src="/pure-yoga-and-basal-strength.png"
        alt="PURE Yoga + Fitness and Basal Strength"
        width={1842}
        height={338}
        sizes="300px"
        className="h-[46px] w-auto"
      />
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--bs-grey-400)]">
        {caption}
      </span>
    </div>
  );
}
