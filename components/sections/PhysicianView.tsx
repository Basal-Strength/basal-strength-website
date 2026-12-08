import Link from "next/link";
import { PAGES } from "@/lib/seo";

// The band that features the interview with Dr. Hakeem. The quotation is his,
// word for word from the interview page; change it only from that page.
export function PhysicianView() {
  return (
    <section
      id="physician-view"
      className="scroll-mt-16 bg-[var(--bs-ink)] text-white"
    >
      <div className="mx-auto grid max-w-[1200px] gap-x-16 gap-y-12 px-8 py-[86px] max-sm:px-[18px] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:items-end">
        <figure>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--bs-indigo)]">
            A physician&rsquo;s view
          </span>

          <blockquote className="mt-6 border-l-2 border-[var(--bs-indigo)] pl-6 text-[clamp(23px,2.7vw,36px)] font-medium leading-[1.28] tracking-[-0.015em] max-sm:pl-4">
            &ldquo;I think the concept of the basal level of strength, the
            minimum you need to live a life worth living, is absolutely
            essential to health over time.&rdquo;
          </blockquote>

          <figcaption className="mt-6 pl-6 font-mono text-[11.5px] uppercase tracking-[0.12em] text-[var(--bs-grey-400)] max-sm:pl-4">
            Dr. Zain Hakeem · RiverRock Medical, Austin
          </figcaption>
        </figure>

        <div className="lg:border-l lg:border-white/15 lg:pl-12">
          <h2
            className="max-w-[16ch] text-[clamp(28px,3vw,40px)] font-semibold uppercase leading-[0.98] tracking-[-0.01em]"
            style={{
              fontFamily: "var(--font-antonio), Antonio, sans-serif",
            }}
          >
            Why strength belongs in the doctor&rsquo;s office
          </h2>

          <p className="mt-5 max-w-[44ch] text-[16px] leading-[1.6] text-[var(--bs-grey-400)]">
            A conversation with Dr. Hakeem: how he defines health, what makes a
            strength assessment clinically useful, and what he learned when he
            went through the Basal Strength assessment himself.
          </p>

          <Link
            href={PAGES.physicianView}
            className="mt-7 inline-flex min-h-[52px] items-center bg-white px-[22px] font-mono text-[12px] uppercase tracking-[0.1em] text-[var(--bs-ink)] transition-colors hover:bg-[var(--bs-indigo-soft)]"
          >
            Read the conversation
          </Link>
        </div>
      </div>
    </section>
  );
}
