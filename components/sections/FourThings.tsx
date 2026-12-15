import Image from "next/image";
import Link from "next/link";

// The short version for the home page. The full description of each part,
// with how it is measured, is on the Method page.
const parts = [
  {
    rate: "Fastest to go",
    name: "Power",
    line: "How fast you can produce force. The hand that finds the rail when you trip.",
    icon: "/handoff/icons/icon-power.svg",
  },
  {
    rate: "Falls faster than mass",
    name: "Peak force",
    line: "The most your muscles can produce. Holding a door against the wind.",
    icon: "/handoff/icons/icon-maximal-force.svg",
  },
  {
    rate: "Usually goes before peak force",
    name: "Force under load",
    line: "The force that shows up in a real movement. The suitcase into the overhead bin.",
    icon: "/handoff/icons/icon-expressed-force.svg",
  },
  {
    rate: "Slowest to go",
    name: "Lean mass",
    line: "How much muscle you carry. The only one you can see.",
    icon: "/handoff/icons/icon-muscle-mass.svg",
  },
];

export function FourThings() {
  return (
    <section
      id="four"
      className="scroll-mt-16 border-b border-[var(--bs-grey-200)] bg-white"
    >
      <div className="mx-auto max-w-[1200px] px-8 py-[86px] max-sm:px-[18px]">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--bs-grey-600)]">
          § 02 · What we measure
        </span>

        <h2
          className="mt-[18px] max-w-[19ch] text-[clamp(30px,4vw,54px)] uppercase leading-[0.95] tracking-[-0.01em]"
          style={{
            fontFamily: "var(--font-antonio), Antonio, sans-serif",
            fontWeight: 600,
          }}
        >
          Strength has four parts.
        </h2>

        <p className="mt-[28px] max-w-[64ch] text-[17px] leading-[1.6] text-[var(--bs-grey-800)]">
          They decline at different rates and respond to different work. You can
          hold your own on one and lose ground on another for years without
          feeling it. So we measure each one separately.
        </p>

        <p className="mt-[16px] max-w-[64ch] text-[17px] leading-[1.6] text-[var(--bs-grey-800)]">
          The Baseline reads two of them, lean mass and grip. The Targeted
          assessment reads three, adding power and the force in your legs and
          upper body. The Deep Dive reads all four.
        </p>

        <div className="mt-10 grid gap-px border border-[var(--bs-grey-200)] bg-[var(--bs-grey-200)] sm:grid-cols-2 lg:grid-cols-4">
          {parts.map((part) => (
            <div key={part.name} className="flex flex-col bg-white px-6 py-7">
              <Image
                src={part.icon}
                alt=""
                width={48}
                height={48}
                className="h-12 w-12"
              />

              <span className="mt-4 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[var(--bs-indigo-deep)]">
                {part.rate}
              </span>

              <h3 className="mt-2 text-[22px] font-semibold tracking-[-0.02em] text-[var(--bs-ink)]">
                {part.name}
              </h3>

              <p className="mt-2 text-[15px] leading-[1.6] text-[var(--bs-grey-600)]">
                {part.line}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-7">
          <Link
            href="/method#measure"
            className="font-mono text-[12px] uppercase tracking-[0.1em] text-[var(--bs-ink)] underline underline-offset-4 hover:text-[var(--bs-indigo-deep)]"
          >
            How each is measured
          </Link>
        </div>
      </div>
    </section>
  );
}
