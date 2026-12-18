import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/sections/Footer";
import { BaselineArc } from "@/components/sections/BaselineArc";
import {
  OfferingButtons,
  OfferingGet,
  OfferingHead,
} from "@/components/sections/OfferingParts";
import {
  bands,
  frame,
  notes,
  notSureYet,
  offerings,
  rows,
  type OfferingKey,
} from "@/lib/offerings";
import { PageFaqs } from "@/components/sections/PageFaqs";
import { JsonLd } from "@/components/ui/JsonLd";
import { RunAtPure } from "@/components/ui/RunAtPure";
import { offeringsFaqs } from "@/lib/faqs";
import { offeringsSchema, pageMeta, PAGES } from "@/lib/seo";

export const metadata = pageMeta({
  title: "What a strength assessment costs in Austin · Basal Strength",
  description:
    "The Basal Baseline, the Targeted Strength Assessment and the Deep Dive Strength Assessment: what each one measures and what it costs.",
  path: PAGES.offerings,
});

// Grid rows, top to bottom. Row 1 is the offering heads, row 13 the feet.
const ROW_OF: Record<string, number> = {
  compared: 2,
  bodycomp: 3,
  aerobic: 4,
  lean: 5,
  peak: 6,
  power: 7,
  load: 8,
  movement: 9,
  run: 10,
  roadmap: 11,
  again: 12,
};

const COLUMN_OF: Record<OfferingKey, number> = {
  baseline: 2,
  targeted: 3,
  deepDive: 4,
};

export default function OfferingsPage() {
  return (
    <>
      <JsonLd data={offeringsSchema()} />

      <Header />

      <main>
        <section className="border-b border-[var(--bs-grey-200)] bg-white">
          <div className="mx-auto max-w-[1200px] px-8 py-[86px] max-sm:px-[18px]">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--bs-grey-600)]">
              What it costs
            </span>

            <h1
              className="mt-[18px] max-w-[19ch] text-[clamp(30px,4vw,54px)] font-semibold uppercase leading-[0.95] tracking-[-0.01em] text-[var(--bs-ink)]"
              style={{
                fontFamily: "var(--font-antonio), Antonio, sans-serif",
              }}
            >
              How much measuring do I actually need?
            </h1>

            <div className="mt-7 max-w-[66ch] text-[17px] leading-[1.6] text-[var(--bs-grey-800)]">
              <p>{frame}</p>
            </div>

            <BaselineArc className="of-arc-grid" />

            <div className="of-grid">
              {/* Row labels: wide screens only */}
              <div className="of-rl of-c1 of-r2">{bands.compared.label}</div>
              <div className="of-rl of-c1 of-r4">{bands.aerobic.label}</div>
              <div className="of-rl of-c1 of-r10">{bands.run.label}</div>
              {rows.map((row) => (
                <div
                  key={row.key}
                  className={`of-rl of-c1 of-r${ROW_OF[row.key]} ${
                    row.sub ? "of-subrow" : ""
                  }`}
                >
                  {row.group && <span className="of-grp">{row.group}</span>}
                  {row.sub ? (
                    <span className="of-sublbl">{row.label}</span>
                  ) : (
                    row.label
                  )}
                </div>
              ))}

              {/* Bands that run across offerings */}
              <div className="of-band of-shared of-all of-r2">
                <span className="of-bl">{bands.compared.label}</span>
                <span className="of-tag">{bands.compared.tag}</span>
                {bands.compared.text}
              </div>

              <div className="of-band of-absent of-all of-r4">
                <span className="of-bl">{bands.aerobic.label}</span>
                <span className="of-tag">{bands.aerobic.tag}</span>
                {bands.aerobic.text}
              </div>

              {offerings.map((offering) => {
                const column = `of-c${COLUMN_OF[offering.key]}`;

                return (
                  <div key={offering.key} className="contents">
                    {offering.key === "targeted" && (
                      <div className="of-band of-pair of-r10">
                        <span className="of-bl">{bands.run.label}</span>
                        <span className="of-tag">{bands.run.tag}</span>
                        <div className="of-two">
                          {bands.run.lines.map((line) => (
                            <div key={line.lead}>
                              <b>{line.lead}</b> {line.text}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <OfferingHead
                      offering={offering}
                      className={`${column} of-r1`}
                    />

                    {rows.map((row) => {
                      const cell = row.cells[offering.key];

                      return (
                        <div
                          key={row.key}
                          className={`of-cell ${column} of-r${ROW_OF[row.key]}`}
                        >
                          <span className="of-lbl">
                            {row.group ? `${row.group} · ` : ""}
                            {row.label}
                          </span>
                          {cell.none ? (
                            <span className="of-none">{cell.text}</span>
                          ) : (
                            <ul className="of-pts">
                              {cell.points?.map((point) => (
                                <li key={point}>{point}</li>
                              ))}
                            </ul>
                          )}
                          {cell.inst && (
                            <span className="of-inst">{cell.inst}</span>
                          )}
                        </div>
                      );
                    })}

                    {offering.key === "baseline" && (
                      <div className={`of-cell ${column} of-r10`}>
                        <span className="of-lbl">{bands.run.label}</span>
                        {bands.run.baseline}
                      </div>
                    )}

                    <div className={`of-foot ${column} of-r13`}>
                      <OfferingGet offering={offering} />
                      <OfferingButtons offering={offering} />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="of-under">
              <p>{notSureYet}</p>
            </div>

            <div className="of-notes">
              {notes.map((note) => (
                <div className="of-note" key={note.k}>
                  <span className="of-nk">{note.k}</span>
                  <span>
                    {note.v}
                    {note.k === "Where" && (
                      <RunAtPure
                        panel
                        caption="The Baseline is run at the Body Lab in PURE Yoga"
                        className="mt-[12px] w-fit max-w-full"
                      />
                    )}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <PageFaqs
          title="Questions about cost and booking"
          faqs={offeringsFaqs}
        />
      </main>

      <Footer />
    </>
  );
}
