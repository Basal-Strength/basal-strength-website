import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/sections/Footer";
import { PageFaqs } from "@/components/sections/PageFaqs";
import { BookLink } from "@/components/ui/BookLink";
import { Placeholder } from "@/components/ui/Placeholder";
import { baselineFaqs } from "@/lib/faqs";
import {
  BASELINE_CITIES,
  BASELINE_DALLAS_FROM,
  BASELINE_WHERE,
  bookingLinks,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
  INQUIRY_FORM,
  PURE_BODY_LAB_URL,
  REVIEW,
  samples,
} from "@/lib/launch";
import { bands, notes, offerings, rows } from "@/lib/offerings";
import { pageMeta, PAGES } from "@/lib/seo";

// The landing page for someone who wants only the Baseline. Every fact on it
// is read from lib/offerings.ts, so it cannot disagree with the cards on the
// home page or the grid on /offerings.

const baseline = offerings.find((offering) => offering.key === "baseline")!;

export const metadata = pageMeta({
  title: `${baseline.name} · Basal Strength`,
  description: `One 45 minute visit in Austin, and in Dallas from ${BASELINE_DALLAS_FROM}, places you across body composition, aerobic fitness, strength and movement. ${baseline.price}, with a DEXA scan and a 30 minute debrief.`,
  path: PAGES.baseline,
});

const antonio = { fontFamily: "var(--font-antonio), Antonio, sans-serif" };

// What the Baseline reads in one grid row, as the grid on /offerings has it.
function reading(key: string) {
  const row = rows.find((entry) => entry.key === key)!;
  return { label: row.label, ...row.cells.baseline };
}

type Part = { label?: string; points: string[]; inst: string };

const areas: { number: string; name: string; parts: Part[] }[] = [
  {
    number: "01",
    name: "Body composition",
    parts: [
      {
        points: reading("bodycomp").points ?? [],
        inst: reading("bodycomp").inst ?? "",
      },
    ],
  },
  {
    number: "02",
    name: "Aerobic fitness",
    parts: [
      {
        points: ["Your VO2 max, from a watch estimate or a lab result"],
        inst: bands.aerobic.tag,
      },
    ],
  },
  {
    number: "03",
    name: "Strength",
    parts: ["peak", "lean"].map((key) => ({
      label: reading(key).label,
      points: reading(key).points ?? [],
      inst: reading(key).inst ?? "",
    })),
  },
  {
    number: "04",
    name: "Movement",
    parts: [
      {
        points: reading("movement").points ?? [],
        inst: reading("movement").inst ?? "",
      },
    ],
  },
];

// Example questions from the questionnaire. Drawn from what the Baseline needs
// to place someone (the ranks are for age, sex and height) and from the
// inquiry form. Shown as examples; keep them true to the booking form.
const questionnaireAsks = [
  "What is your age, sex and height?",
  "How active are you now?",
  "Is there an injury or pain we should know about?",
  "What brought you here?",
  "Do you have a DEXA scan from the last 45 days?",
  "Do you have a VO2 max from a watch or a lab?",
];

const where = BASELINE_WHERE;

const steps: {
  number: string;
  when: string;
  title: string;
  text: string;
  asks?: string[];
  owed?: string;
}[] = [
  {
    number: "01",
    when: "Before your visit",
    title: baseline.entails[0].what,
    text: "You fill it in online before you come in.",
    asks: questionnaireAsks,
  },
  {
    number: "02",
    when: baseline.entails[1].time ?? "",
    title: "The visit",
    text: `${where} A DEXA scan, unless you have one from the last 45 days. Grip on a hand dynamometer, both hands. Range of motion at your shoulders and hips, captured on video.`,
  },
  {
    number: "03",
    when: baseline.entails[2].time ?? "",
    title: "The debrief, by video",
    text: "Your results reach you within 5 business days of your visit, and we walk you through them together.",
  },
];

const credit = notes.find((note) => note.k === "Baseline credit")?.v ?? "";

function BookNow({ dark = false }: { dark?: boolean }) {
  const link = bookingLinks.baselineBook;
  const gift = bookingLinks.baselineGift;

  return (
    <div className="flex flex-col items-start gap-3">
      <div className="flex flex-wrap gap-3">
        <BookLink
          href={link.url ?? INQUIRY_FORM}
          className={`inline-flex min-h-[54px] items-center justify-center px-[28px] font-mono text-[12px] uppercase tracking-[0.12em] transition-opacity hover:opacity-90 ${
            dark
              ? "bg-[var(--bs-indigo)] text-[var(--bs-ink)]"
              : "bg-[var(--bs-ink)] text-white"
          }`}
        >
          Book now
        </BookLink>

        {gift.url && (
          <BookLink
            href={gift.url}
            className={`inline-flex min-h-[54px] items-center justify-center border px-[28px] font-mono text-[12px] uppercase tracking-[0.12em] transition-opacity hover:opacity-80 ${
              dark
                ? "border-[var(--bs-grey-600)] text-white"
                : "border-[var(--bs-ink)] text-[var(--bs-ink)]"
            }`}
          >
            Give a Baseline
          </BookLink>
        )}
      </div>

      {!link.url && <Placeholder dark={dark} owed={link.owed} />}
    </div>
  );
}

// The PURE Yoga and Basal Strength lockup from the co-branded flyers, on the
// two dark blocks, to show where the Baseline is run.
function RunAtPure() {
  return (
    <div className="mt-[28px] flex flex-wrap items-center gap-x-5 gap-y-3">
      <Image
        src="/pure-yoga-and-basal-strength.png"
        alt="PURE Yoga + Fitness and Basal Strength"
        width={1842}
        height={338}
        sizes="300px"
        className="h-[46px] w-auto"
      />
      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--bs-grey-400)]">
        Run at the Body Lab in PURE Yoga
      </span>
    </div>
  );
}

export default function BaselinePage() {
  const showSample = Boolean(samples.baseline.url) || REVIEW;

  return (
    <>
      <Header />

      <main>
        <section className="bg-[var(--bs-ink)] text-white">
          <div
            className={`mx-auto grid max-w-[1200px] gap-x-14 gap-y-12 px-8 pb-[72px] pt-[86px] max-sm:px-[18px] ${
              showSample
                ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,0.62fr)] lg:items-center"
                : ""
            }`}
          >
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--bs-indigo)]">
                {baseline.name} · {BASELINE_CITIES}
              </div>

              <h1
                className="mt-[26px] max-w-[17ch] text-[clamp(38px,5.2vw,72px)] uppercase leading-[0.95] tracking-[-0.01em]"
                style={antonio}
              >
                &ldquo;{baseline.quote}&rdquo;
              </h1>

              <p className="mt-[30px] max-w-[620px] text-[20px] leading-[1.55] text-[var(--bs-grey-200)]">
                {baseline.different}
              </p>

              <dl className="mt-[34px] grid max-w-[760px] gap-px border border-[var(--bs-grey-800)] bg-[var(--bs-grey-800)] sm:grid-cols-3">
                {[
                  { k: "Price", v: baseline.price },
                  { k: "One visit", v: "45 minutes" },
                  { k: "Debrief, by video", v: "30 minutes" },
                ].map((fact) => (
                  <div key={fact.k} className="bg-[var(--bs-ink)] px-5 py-4">
                    <dt className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--bs-grey-400)]">
                      {fact.k}
                    </dt>
                    <dd
                      className="mt-2 text-[30px] font-semibold uppercase leading-none"
                      style={antonio}
                    >
                      {fact.v}
                    </dd>
                  </div>
                ))}
              </dl>

              <RunAtPure />

              <div className="mt-[30px]">
                <BookNow dark />
              </div>
            </div>

            {showSample && (
              <div>
                {samples.baseline.url ? (
                  <figure className="min-w-0 max-w-[440px] lg:ml-auto">
                    <a
                      href={samples.baseline.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block border border-[var(--bs-grey-800)] bg-white transition-opacity hover:opacity-90"
                    >
                      <Image
                        src={samples.baseline.image}
                        alt="A sample Physical Capacity Baseline page: a summary and where to focus on the left, and the readings for body composition, aerobic fitness, strength and movement on the right, each with its rating"
                        width={1632}
                        height={2112}
                        sizes="(min-width: 1024px) 440px, 100vw"
                        className="h-auto w-full"
                      />
                    </a>

                    <figcaption className="mt-[10px] font-mono text-[11px] leading-[1.5] tracking-[0.06em] text-[var(--bs-grey-400)]">
                      A sample Baseline page. One real client, de-identified.
                      Select it to open the full page.
                    </figcaption>
                  </figure>
                ) : (
                  <div className="flex aspect-[8.5/11] max-w-[380px] items-center justify-center border border-dashed border-[var(--bs-grey-600)] p-6">
                    <Placeholder dark owed={samples.baseline.owed} />
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        <section
          id="areas"
          className="scroll-mt-16 border-b border-[var(--bs-grey-200)] bg-white"
        >
          <div className="mx-auto max-w-[1200px] px-8 py-[86px] max-sm:px-[18px]">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--bs-grey-600)]">
              What you get
            </span>

            <h2
              className="mt-[18px] max-w-[19ch] text-[clamp(30px,4vw,54px)] font-semibold uppercase leading-[0.95] tracking-[-0.01em] text-[var(--bs-ink)]"
              style={antonio}
            >
              One page, four areas of physical capacity
            </h2>

            <p className="mt-7 max-w-[64ch] text-[17px] leading-[1.6] text-[var(--bs-grey-800)]">
              {baseline.get}
            </p>

            <div className="mt-12">
              <div className="grid content-start gap-px border border-[var(--bs-grey-200)] bg-[var(--bs-grey-200)] sm:grid-cols-2 lg:grid-cols-4">
                {areas.map((area) => (
                  <article key={area.number} className="bg-white px-6 py-7">
                    <span
                      className="text-[34px] font-semibold leading-none text-[var(--bs-grey-200)]"
                      style={antonio}
                    >
                      {area.number}
                    </span>

                    <h3 className="mt-3 text-[21px] font-semibold leading-[1.2] tracking-[-0.02em] text-[var(--bs-ink)]">
                      {area.name}
                    </h3>

                    {area.parts.map((part) => (
                      <div
                        key={part.inst + (part.label ?? "")}
                        className="mt-4"
                      >
                        {part.label && (
                          <div className="mb-1 text-[14.5px] font-semibold text-[var(--bs-ink)]">
                            {part.label}
                          </div>
                        )}

                        <ul className="text-[14.5px] leading-[1.6] text-[var(--bs-grey-600)]">
                          {part.points.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>

                        <div className="mt-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--bs-indigo-deep)]">
                          {part.inst}
                        </div>
                      </div>
                    ))}
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="visit"
          className="scroll-mt-16 border-b border-[var(--bs-grey-200)] bg-[var(--bs-grey-50)]"
        >
          <div className="mx-auto max-w-[1200px] px-8 py-[86px] max-sm:px-[18px]">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--bs-grey-600)]">
              How it goes
            </span>

            <h2
              className="mt-[18px] max-w-[19ch] text-[clamp(30px,4vw,54px)] font-semibold uppercase leading-[0.95] tracking-[-0.01em] text-[var(--bs-ink)]"
              style={antonio}
            >
              A questionnaire, one visit and a debrief
            </h2>

            <div className="mt-12 grid gap-px border border-[var(--bs-grey-200)] bg-[var(--bs-grey-200)] md:grid-cols-3">
              {steps.map((step) => (
                <article
                  key={step.number}
                  className="flex min-h-[230px] flex-col bg-white px-6 py-7"
                >
                  <span
                    className="text-[40px] font-semibold leading-none text-[var(--bs-grey-200)]"
                    style={antonio}
                  >
                    {step.number}
                  </span>

                  <h3 className="mt-3 text-[21px] font-semibold leading-[1.2] tracking-[-0.02em] text-[var(--bs-ink)]">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-[14.5px] leading-[1.6] text-[var(--bs-grey-600)]">
                    {step.text}
                  </p>

                  {step.asks && (
                    <div className="mt-4 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--bs-grey-600)]">
                      Example questions
                    </div>
                  )}

                  {step.asks && (
                    <ul className="mt-2 list-disc pl-[18px] text-[14.5px] leading-[1.6] text-[var(--bs-grey-600)] marker:text-[var(--bs-indigo)]">
                      {step.asks.map((ask) => (
                        <li key={ask}>{ask}</li>
                      ))}
                    </ul>
                  )}

                  {step.owed && (
                    <div className="mt-3">
                      <Placeholder owed={step.owed} />
                    </div>
                  )}

                  <span className="mt-auto pt-5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--bs-grey-400)]">
                    {step.when}
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="next"
          className="scroll-mt-16 border-b border-[var(--bs-grey-200)] bg-white"
        >
          <div className="mx-auto grid max-w-[1200px] gap-x-16 gap-y-10 px-8 py-[86px] max-sm:px-[18px] lg:grid-cols-2">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--bs-grey-600)]">
                Where it stops
              </span>

              <p className="mt-[18px] max-w-[22ch] text-[clamp(24px,2.6vw,34px)] font-medium leading-[1.25] tracking-[-0.015em] text-[var(--bs-ink)]">
                {baseline.aside}
              </p>
            </div>

            <div className="lg:border-l lg:border-[var(--bs-grey-200)] lg:pl-12">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--bs-grey-600)]">
                Where it can go
              </span>

              <p className="mt-[18px] max-w-[52ch] text-[17px] leading-[1.6] text-[var(--bs-grey-800)]">
                The two strength assessments read deeper into your strength, and
                going deeper is for a question the Baseline leaves open.{" "}
                {credit}
              </p>

              <Link
                href={PAGES.offerings}
                className="mt-7 inline-flex min-h-[48px] items-center border border-[var(--bs-ink)] px-[18px] font-mono text-[11.5px] uppercase tracking-[0.1em] text-[var(--bs-ink)] transition-colors hover:bg-[var(--bs-grey-100)]"
              >
                See what each one measures and costs
              </Link>
            </div>
          </div>
        </section>

        <PageFaqs title="Questions about the Baseline" faqs={baselineFaqs} />

        <section
          id="book"
          className="scroll-mt-16 bg-[var(--bs-ink)] text-white"
        >
          <div className="mx-auto max-w-[1200px] px-8 py-[86px] max-sm:px-[18px]">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--bs-indigo)]">
              {baseline.name} · {BASELINE_CITIES}
            </span>

            <h2
              className="mt-[18px] max-w-[19ch] text-[clamp(30px,4vw,54px)] font-semibold uppercase leading-[0.95] tracking-[-0.01em]"
              style={antonio}
            >
              Book your Baseline
            </h2>

            <p className="mt-6 max-w-[52ch] text-[17px] leading-[1.6] text-[var(--bs-grey-400)]">
              {baseline.price}. One 45 minute visit and a 30 minute debrief by
              video. {where} Visits are by appointment on weekdays, with select
              evening and weekend times.
            </p>

            <RunAtPure />

            <a
              href={PURE_BODY_LAB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block font-mono text-[11.5px] uppercase tracking-[0.1em] text-white underline-offset-4 hover:underline"
            >
              See the Body Lab at PURE Yoga
            </a>

            <div className="mt-[30px]">
              <BookNow dark />
            </div>

            <p className="mt-8 font-mono text-[11.5px] uppercase tracking-[0.1em] text-[var(--bs-grey-400)]">
              A question first?{" "}
              <a
                href={CONTACT_PHONE_HREF}
                className="text-white hover:underline"
              >
                {CONTACT_PHONE}
              </a>{" "}
              ·{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-white hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
