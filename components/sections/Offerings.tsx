import Link from "next/link";
import { BaselineArc } from "@/components/sections/BaselineArc";
import {
  OfferingButtons,
  OfferingGet,
  OfferingHead,
} from "@/components/sections/OfferingParts";
import { frame, notSureYet, offerings, resultsLine } from "@/lib/offerings";

// Home page: the three offerings with their prices and buttons.
export function Offerings() {
  return (
    <section
      id="offerings"
      className="scroll-mt-16 border-b border-[var(--bs-grey-200)] bg-white"
    >
      <div className="mx-auto max-w-[1200px] px-8 py-[86px] max-sm:px-[18px]">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--bs-grey-600)]">
          § 06 · How to start
        </span>

        <h2
          className="mt-[18px] max-w-[19ch] text-[clamp(30px,4vw,54px)] uppercase leading-[0.95] tracking-[-0.01em]"
          style={{
            fontFamily: "var(--font-antonio), Antonio, sans-serif",
            fontWeight: 600,
          }}
        >
          How much measuring do I actually need?
        </h2>

        <div className="mt-[28px] max-w-[66ch] text-[17px] leading-[1.6] text-[var(--bs-grey-800)]">
          <p>{frame}</p>
        </div>

        <BaselineArc />

        <div className="of-cards">
          {offerings.map((offering) => (
            <OfferingHead key={offering.key} offering={offering}>
              <OfferingGet offering={offering} />
              <OfferingButtons offering={offering} />
            </OfferingHead>
          ))}
        </div>

        <div className="of-under">
          <p>{notSureYet}</p>
          <p>{resultsLine}</p>
        </div>

        <div className="mt-9">
          <Link
            href="/offerings"
            className="inline-flex min-h-[52px] items-center border border-[var(--bs-ink)] px-[22px] font-mono text-[12px] uppercase tracking-[0.1em] text-[var(--bs-ink)] transition-colors hover:bg-[var(--bs-grey-100)]"
          >
            See what each one measures
          </Link>
        </div>
      </div>
    </section>
  );
}
