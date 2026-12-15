import Image from "next/image";
import Link from "next/link";
import { offerings } from "@/lib/offerings";

// Read from the offerings, so the button cannot disagree with the cards.
const baselinePrice =
  offerings.find((offering) => offering.key === "baseline")?.price ?? "";

export function Hero() {
  return (
    <section className="bg-[var(--bs-ink)] text-white">
      <div className="mx-auto max-w-[1200px] px-8 pb-[72px] pt-[86px] max-sm:px-[18px]">
        {/* Basal mark only */}
        <Image
          src="/handoff/basal-mark.svg"
          alt="Basal Strength"
          width={84}
          height={84}
          priority
          className="h-[84px] w-[84px]"
        />

        <div className="grid items-center gap-x-[56px] gap-y-[40px] lg:grid-cols-[minmax(0,1fr)_420px]">
          <div>
            <div className="mt-[22px] font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--bs-indigo)]">
              Strength Assessment for Functional and Longevity Medicine ·
              Austin, Texas
            </div>

            <h1
              className="mt-[26px] max-w-[18ch] text-[clamp(38px,5.2vw,72px)] uppercase leading-[0.95] tracking-[-0.01em]"
              style={{
                fontFamily: "var(--font-antonio), Antonio, sans-serif",
              }}
            >
              Will my body keep up with the life I want to live?
            </h1>

            <p className="mt-[30px] max-w-[620px] text-[20px] leading-[1.55] text-[var(--bs-grey-200)]">
              We measure how strong you are, find the limits you can&apos;t feel
              yet, and tell you what to work on first.
            </p>

            <div className="mt-[30px] flex flex-wrap gap-3">
              <Link
                href="#offerings"
                className="inline-flex min-h-[54px] items-center justify-center bg-[var(--bs-indigo)] px-[28px] font-mono text-[12px] uppercase tracking-[0.12em] text-[var(--bs-ink)] transition-opacity hover:opacity-90"
              >
                How to start
              </Link>

              <Link
                href="/baseline"
                className="inline-flex min-h-[54px] items-center justify-center border border-[var(--bs-grey-600)] px-[28px] font-mono text-[12px] uppercase tracking-[0.12em] text-white transition-colors hover:border-white"
              >
                Start with the Baseline · {baselinePrice}
              </Link>

              <Link
                href="/method#report"
                className="inline-flex min-h-[54px] items-center justify-center border border-[var(--bs-grey-600)] px-[28px] font-mono text-[12px] uppercase tracking-[0.12em] text-white transition-colors hover:border-white"
              >
                See a sample report
              </Link>
            </div>
          </div>

          <Image
            src="/session/foot-onto-the-plates.jpg"
            alt="One foot on the left of two force plates, with the pulling straps at each side"
            width={1112}
            height={712}
            priority
            sizes="(min-width: 1024px) 420px, 100vw"
            className="aspect-[3/2] w-full border border-[var(--bs-grey-800)] object-cover object-[20%_50%] lg:aspect-square"
          />
        </div>

        <div className="mt-[56px] border-t border-[var(--bs-grey-800)] pt-[20px]">
          <div className="flex flex-wrap gap-x-[42px] gap-y-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--bs-grey-600)]">
            <span>
              VALD force plates · Velocity-based lifting · DEXA · Dynamometry
            </span>

            <span>
              Developed with a longevity physician · In use in his Austin
              practice
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
