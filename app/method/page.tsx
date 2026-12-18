import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/sections/Footer";
import { PageFaqs } from "@/components/sections/PageFaqs";
import { PartnerEcosystem } from "@/components/sections/PartnerEcosystem";
import { PhysicianView } from "@/components/sections/PhysicianView";
import { Placeholder } from "@/components/ui/Placeholder";
import { methodFaqs } from "@/lib/faqs";
import { samples, samplesByOffering } from "@/lib/launch";
import { offerings } from "@/lib/offerings";
import { pageMeta, PAGES } from "@/lib/seo";

export const metadata = pageMeta({
  title: "How a strength assessment works in Austin · Basal Strength",
  description:
    "Intake, measurement, the report and the re-measure: how a Basal Strength assessment runs, what it is measured with, and who is in the room.",
  path: PAGES.method,
});

// Frames from the session film.
const session = [
  {
    src: "/session/two-feet-on-the-plates.jpg",
    width: 1992,
    height: 1009,
    position: "object-[48%_50%]",
    alt: "Two feet from above, each standing on its own force plate",
    caption: "Each foot on its own force plate",
  },
  {
    src: "/session/hands-on-the-bar.jpg",
    width: 1382,
    height: 1125,
    position: "object-[50%_30%]",
    alt: "Two hands gripping a bar strapped down to the force plates",
    caption: "A pull on a bar that does not move",
  },
  {
    src: "/session/reading-the-tablet.jpg",
    width: 1992,
    height: 1242,
    position: "object-[50%_80%]",
    alt: "The assessor reading force on a tablet while the pull happens",
    caption: "The force, read as it is produced",
  },
];

const steps = [
  {
    number: "01",
    title: "Intake & history",
    description:
      "What you want your body to still be doing, where it has hurt, what your physician, or whoever leads your care, is already managing, old injuries included. This conversation decides what the numbers mean later, so it is part of the work rather than paperwork before it.",
    when: "30 min · before",
  },
  {
    number: "02",
    title: "Measurement",
    description:
      "In the two strength assessments, range of motion at hips, shoulders and ankles is measured with a goniometer, and grip on a dynamometer, both hands. On VALD force plates you jump, land, balance with your eyes closed, and pull against a fixed bar, so the plates record how much force each side produces. In the Deep Dive, a velocity sensor reads bar speed under load, which gives us your lifts without a maximal attempt. A DEXA scan gives us the lean mass. Someone with a physical therapy background watches all of it. The Baseline is shorter: a DEXA scan, grip, and your shoulders and hips captured on video.",
    when: "45 min to 2 hrs · session",
  },
  {
    number: "03",
    title: "The report",
    description:
      "Where your strength stands, part by part, what is holding each part back, and what to fix first. Written so you, your physician, your physical therapist and your trainer are reading the same document.",
    when: "Written",
  },
  {
    number: "04",
    title: "Re-measure",
    description:
      "We compare you to you. Every measure carries a margin of error, and we only call something a change when it clears that margin.",
    when: "12 to 16 weeks · Deep Dive",
  },
];

export default function MethodPage() {
  return (
    <>
      <Header />

      <main>
        <section
          id="method"
          className="border-b border-[var(--bs-grey-200)] bg-[var(--bs-grey-50)]"
        >
          <div className="mx-auto max-w-[1200px] px-8 py-[86px] max-sm:px-[18px]">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--bs-grey-600)]">
              Method &amp; people · The method
            </span>

            <h1
              className="mt-[18px] max-w-[19ch] uppercase text-[clamp(30px,4vw,54px)] font-semibold leading-[0.95] tracking-[-0.01em] text-[var(--bs-ink)]"
              style={{
                fontFamily: "var(--font-antonio), Antonio, sans-serif",
              }}
            >
              What happens in an assessment, step by step?
            </h1>

            <div className="mt-7 max-w-[64ch] text-[17px] leading-[1.6] text-[var(--bs-grey-800)]">
              <p>
                Everything gets written down, including what we could not
                measure, and every number you are compared against has a source
                we name.
              </p>
            </div>

            <div className="mt-12 grid gap-px border border-[var(--bs-grey-200)] bg-[var(--bs-grey-200)] md:grid-cols-2 lg:grid-cols-4">
              {steps.map((step) => (
                <article
                  key={step.number}
                  className="flex min-h-[280px] flex-col bg-white px-6 py-7"
                >
                  <span
                    className="text-[40px] font-semibold leading-none text-[var(--bs-grey-200)]"
                    style={{
                      fontFamily: "var(--font-antonio), Antonio, sans-serif",
                    }}
                  >
                    {step.number}
                  </span>

                  <h2 className="mt-3 text-[21px] font-semibold leading-[1.2] tracking-[-0.02em] text-[var(--bs-ink)]">
                    {step.title}
                  </h2>

                  <p className="mt-3 text-[14.5px] leading-[1.6] text-[var(--bs-grey-600)]">
                    {step.description}
                  </p>

                  <span className="mt-auto pt-5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--bs-grey-400)]">
                    {step.when}
                  </span>
                </article>
              ))}
            </div>

            <div className="mt-[26px] grid gap-x-5 gap-y-7 sm:grid-cols-3">
              {session.map((frame) => (
                <figure key={frame.src}>
                  <Image
                    src={frame.src}
                    alt={frame.alt}
                    width={frame.width}
                    height={frame.height}
                    sizes="(min-width: 1200px) 365px, (min-width: 640px) 33vw, 100vw"
                    className={`aspect-[4/3] w-full object-cover ${frame.position}`}
                  />
                  <figcaption className="mt-[10px] font-mono text-[11px] tracking-[0.06em] text-[var(--bs-grey-600)]">
                    {frame.caption}
                  </figcaption>
                </figure>
              ))}
            </div>

            <p className="mt-[26px] max-w-[66ch] border-l-2 border-[var(--bs-indigo)] pl-4 text-[15px] leading-[1.6] text-[var(--bs-grey-600)]">
              We change the protocol to fit you. If a movement is not safe for
              you, we do not run it, and the report says which one and why. If
              no published reference exists for someone your age and sex, we say
              the comparison was constructed, and name what it was built from.
            </p>
          </div>
        </section>

        <PartnerEcosystem />

        <PhysicianView />

        <section
          id="report"
          className="border-b border-[var(--bs-grey-200)] bg-white"
        >
          <div className="mx-auto max-w-[1200px] px-8 py-[86px] max-sm:px-[18px]">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--bs-grey-600)]">
              Method &amp; people · The report
            </span>

            <h2
              className="mt-[18px] max-w-[19ch] uppercase text-[clamp(30px,4vw,54px)] font-semibold leading-[0.95] tracking-[-0.01em] text-[var(--bs-ink)]"
              style={{
                fontFamily: "var(--font-antonio), Antonio, sans-serif",
              }}
            >
              One picture, and everyone works from it.
            </h2>

            <div className="mt-12 grid gap-[60px] lg:grid-cols-2 lg:items-start">
              <div className="max-w-[64ch] space-y-4 text-[17px] leading-[1.6] text-[var(--bs-grey-800)]">
                <p>
                  The report comes from the person who ran the session, and the
                  raw data and every reference population are in the back.
                </p>

                <p>
                  Sometimes the answer is that something is not within reach, or
                  not yet. Sometimes it is that what you came in worried about
                  is already fine. The report says either one plainly, and says
                  what to do about the rest.
                </p>

                <p>
                  Percentiles come from named reference populations: NHANES,
                  VALD, and published norms. Every source is cited.
                </p>

                <div className="pt-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--bs-grey-600)]">
                    Samples, by offering
                  </span>

                  <p className="mt-3 text-[15px] leading-[1.55] text-[var(--bs-grey-800)]">
                    Each sample sits under the offering it shows. The Baseline
                    and Targeted samples are the same man, so you can see what
                    the Targeted assessment adds.
                  </p>

                  {offerings.map((offering) => (
                    <div
                      key={offering.key}
                      className="mt-6 border-t border-[var(--bs-grey-200)] pt-5"
                    >
                      <h3 className="text-[16px] font-semibold leading-[1.3] text-[var(--bs-ink)]">
                        {offering.name}
                        <span className="font-normal text-[var(--bs-grey-600)]">
                          {" "}
                          · {offering.price}
                        </span>
                      </h3>

                      <div className="mt-3 flex flex-col gap-3">
                        {samplesByOffering[offering.key].map((sample) =>
                          sample.url ? (
                            <a
                              key={sample.url}
                              href={sample.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[48px] w-fit flex-wrap items-center gap-x-3 border border-[var(--bs-ink)] px-[20px] py-2 font-mono text-[12px] uppercase tracking-[0.1em] text-[var(--bs-ink)] transition-colors hover:bg-[var(--bs-grey-100)]"
                            >
                              {sample.label}
                              <span className="text-[var(--bs-grey-600)]">
                                {sample.pages}
                              </span>
                            </a>
                          ) : (
                            <Placeholder key={sample.owed} owed={sample.owed} />
                          ),
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <figure className="min-w-0">
                <a
                  href={samples.report.url ?? undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block border border-[var(--bs-grey-200)] bg-white p-5 transition-colors hover:border-[var(--bs-ink)] max-sm:p-3"
                >
                  <Image
                    src="/samples/sample-deep-dive-where-you-stand.png"
                    alt="Page two of a sample Deep Dive report, Where you stand: each part of strength with its rating, its percentile, the left and right difference and the finding it belongs to"
                    width={1420}
                    height={1945}
                    className="h-auto w-full"
                  />
                </a>

                <figcaption className="mt-[10px] font-mono text-[11px] leading-[1.5] tracking-[0.06em] text-[var(--bs-grey-600)]">
                  Page 2 of 7 in a sample Deep Dive report: Where you stand. One
                  real client, de-identified. Select it to open the whole
                  report.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section
          id="people"
          className="border-b border-[var(--bs-grey-200)] bg-[var(--bs-grey-50)]"
        >
          <div className="mx-auto max-w-[1200px] px-8 py-[86px] max-sm:px-[18px]">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--bs-grey-600)]">
              Method &amp; people · The people
            </span>

            <h2
              className="mt-[18px] max-w-[19ch] uppercase text-[clamp(30px,4vw,54px)] font-semibold leading-[0.95] tracking-[-0.01em] text-[var(--bs-ink)]"
              style={{
                fontFamily: "var(--font-antonio), Antonio, sans-serif",
              }}
            >
              Who is in the room
            </h2>

            <div className="mt-7 flex max-w-[64ch] flex-col gap-4 text-[17px] leading-[1.6] text-[var(--bs-grey-800)]">
              <p>
                Force plates are precise, and precision is not the hard part. A
                plate records one moment, and that record does not include your
                fears, your medications, or what has changed since last time.
              </p>

              <p className="text-[20px] font-medium text-[var(--bs-ink)]">
                Two people hold what the plate does not. In the two strength
                assessments, both are in the room with you.
              </p>
            </div>

            <div className="mt-12 grid gap-px border border-[var(--bs-grey-200)] bg-[var(--bs-grey-200)] lg:grid-cols-2">
              <article className="flex flex-col gap-3 bg-white px-7 py-8">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--bs-indigo-deep)]">
                  Runs the session and writes the report
                </span>

                <h3
                  className="text-[30px] font-semibold uppercase leading-none text-[var(--bs-ink)]"
                  style={{
                    fontFamily: "var(--font-antonio), Antonio, sans-serif",
                  }}
                >
                  Fayaz Jaffer
                </h3>

                <span className="-mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--bs-grey-400)]">
                  Basal Strength · Founder
                </span>

                <p className="text-[14.5px] leading-[1.6] text-[var(--bs-grey-600)]">
                  I run your session, and I build your report with an AI model
                  that follows our written reporting rules: every claim sized to
                  the evidence, every number carrying its source. Nothing
                  reaches you that I have not reviewed line by line and stand
                  behind.
                </p>

                <p className="text-[14.5px] leading-[1.6] text-[var(--bs-grey-600)]">
                  I ask about your training and your injuries, what worries you,
                  and what you would like to still be doing in twenty years. I
                  ask during the session, not on a form. Without it, the numbers
                  have nothing to be measured against.
                </p>

                <p className="text-[14.5px] leading-[1.6] text-[var(--bs-grey-600)]">
                  For twenty-one years I built strategies and roadmaps for
                  companies. Yours is smaller, and it matters more: what to fix
                  first, in what sequence, and a date to check it against.
                </p>

                <div className="mt-auto border-t border-[var(--bs-grey-200)] pt-4 text-[14px] leading-[1.55] text-[var(--bs-ink)]">
                  <b className="mb-[6px] block font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--bs-grey-400)]">
                    What I do
                  </b>
                  Measure, read it against people your age and against you,
                  write it down, and sit with you while you read it.
                </div>
              </article>

              <article className="flex flex-col gap-3 bg-white px-7 py-8">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--bs-indigo-deep)]">
                  Safety and how you move
                </span>

                <h3
                  className="text-[30px] font-semibold uppercase leading-none text-[var(--bs-ink)]"
                  style={{
                    fontFamily: "var(--font-antonio), Antonio, sans-serif",
                  }}
                >
                  Someone with a physical therapy background
                </h3>

                <span className="-mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--bs-grey-400)]">
                  In the room, the whole session
                </span>

                <p className="text-[14.5px] leading-[1.6] text-[var(--bs-grey-600)]">
                  Before anything is loaded, he decides what is safe to measure
                  and scales each movement to your ability. Then he runs the
                  measurements with you: the joint angles, the grip trials, the
                  positions on the plate.
                </p>

                <p className="text-[14.5px] leading-[1.6] text-[var(--bs-grey-600)]">
                  While you work, he is watching your mechanics. A person
                  watching sees the side that gives out only once you are tired,
                  the form that changes as load climbs, and the compensation
                  that points to an old injury you did not think to mention.
                  What he sees goes in the report beside the numbers.
                </p>

                <div className="mt-auto border-t border-[var(--bs-grey-200)] pt-4 text-[14px] leading-[1.55] text-[var(--bs-ink)]">
                  <b className="mb-[6px] block font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[var(--bs-grey-400)]">
                    What he does
                  </b>
                  Takes the measurements, guards your form, holds every movement
                  inside your ability, and sees what no instrument records.
                </div>
              </article>
            </div>

            <div className="mt-7 flex max-w-[64ch] flex-col gap-4 text-[17px] leading-[1.6] text-[var(--bs-grey-800)]">
              <p>
                If you do not have a physician or a therapist, ask us. We have a
                set of partner service providers we can recommend, and we take
                no commission for the services they offer.
              </p>
            </div>
          </div>
        </section>

        <PageFaqs title="Questions about the session" faqs={methodFaqs} />
      </main>

      <Footer />
    </>
  );
}
