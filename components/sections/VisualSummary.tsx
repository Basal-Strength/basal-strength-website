import Link from "next/link";
import {
  CaseFigure,
  CaseFigureKeyLine,
  type CaseFigureKey,
} from "@/components/sections/CaseFigures";

// Four anonymized client cases. Every figure is from that client's report.
// "Why it mattered" is the report's own reason, and "What happened next" is
// what the report set: no one here has been re-measured yet, so it is a
// plan, never an outcome. One balance case only, and no finding a DEXA scan
// alone would have shown.
const cases: {
  figure: CaseFigureKey;
  title: string;
  situation: string;
  found: string;
  why: string;
  next: string;
}[] = [
  {
    figure: "push",
    title: "One arm at a time, his left pushes 14 percent less than his right",
    situation:
      "Fifty-nine. He trains a martial art and yoga most weeks, and wants fifty push-ups and ten pull-ups at seventy. His left shoulder hurts and wakes him at night.",
    found:
      "Seated, pushing a handle straight forward with one arm at a time, his left reached 76 pounds of force and his right 88: the left 14 percent lower, on both attempts. In push-ups on the plates, his left hand carried more on the way down, and his right carried more at the bottom and pushing back up, on all three.",
    why: "Fifty push-ups at seventy is his goal. In each push-up his right takes over at the bottom and on the way back up, so the left does less than its share there. That uneven share and the lower left may hold the goal back.",
    next: "The report set a clinician's look at the shoulder pain first, and one-arm pressing for part of each session, so the left does its full share.",
  },
  {
    figure: "shoulder",
    title: "Overhead, her left shoulder holds less than her right",
    situation: "Forty-one. She runs, skis and lifts.",
    found:
      "Lying face down and pressing one hand at a time into a plate, her left held 17 percent less than the right with the arm straight overhead, and 12 percent less angled overhead, on every attempt. Out to the side the two were level. The person watching saw her left shoulder sit higher at the back during the holds.",
    why: "Lifting a bag into an overhead bin or a child onto her shoulders asks a shoulder to hold with the arm up. Her left gives less there. With the arm out to the side the two were level, so the gap is in the overhead position.",
    next: "The report set overhead holds and presses to start now, with an extra set for the left.",
  },
  {
    figure: "twoLeg",
    title: "Equal strength in each leg, and the right doing more of the work",
    situation: "Thirty. He lifts four or five days a week and sprints.",
    found:
      "One leg at a time, his legs pushed equally hard. Jumping from both feet, the right led on every jump, by about 13 percent. A second measurement agreed: holding a squat against a fixed bar, the left pushed less on every effort, from the start of the push to its peak.",
    why: "Every jump he trains gives the right more of the work, so the left trains less. Jumping and sprinting ask both legs to do their share.",
    next: "The report put one-leg jumps and one-leg strength work first, so the left does its share.",
  },
  {
    figure: "knees",
    title: "Even strength in each leg, and knees that move inward under effort",
    situation:
      "Forty-seven. He walks twice a day and gets to the gym every couple of weeks. At seventy he wants to be hiking with his grandchildren and strong enough to lift a person if he had to.",
    found:
      "Standing up from a box on one leg, his legs were within three percent of each other: 190 pounds of force on the left, 185 on the right. On both sides his knees moved inward as he did it, and again around the jump and on the hop landings. The plates do not record where a knee points, so this came from the person watching every rep.",
    why: "Stairs, hills and a lift overhead all ask a joint to hold its line under his weight. A joint that drifts out of line with no weight on tends to drift further once weight is added.",
    next: "The report set hip and glute strengthening to start now, with one-leg practice at home.",
  },
];

const parts = [
  { key: "situation", label: "Situation" },
  { key: "found", label: "What Basal found" },
  { key: "why", label: "Why it mattered" },
  { key: "next", label: "What happened next" },
] as const;

export function VisualSummary() {
  return (
    <section
      id="findings"
      className="scroll-mt-16 border-b border-[var(--bs-grey-200)] bg-[var(--bs-grey-50)]"
    >
      <div className="mx-auto max-w-[1200px] px-8 py-[86px] max-sm:px-[18px]">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--bs-grey-600)]">
          § 03 · What we find
        </span>

        <h2
          className="mt-[18px] max-w-[19ch] text-[clamp(30px,4vw,54px)] uppercase leading-[0.95] tracking-[-0.01em]"
          style={{
            fontFamily: "var(--font-antonio), Antonio, sans-serif",
            fontWeight: 600,
          }}
        >
          What the assessment finds.
        </h2>

        <p className="mt-[28px] max-w-[64ch] text-[17px] leading-[1.6] text-[var(--bs-grey-800)]">
          Four people, anonymized. Four findings they could not have felt from
          the inside, and what each report did with it.
        </p>

        <CaseFigureKeyLine />

        <div className="mt-8 flex flex-col">
          {cases.map((item) => (
            <article
              key={item.title}
              className="border-t border-[var(--bs-grey-200)] py-[34px]"
            >
              <h3 className="max-w-[30ch] text-[24px] font-semibold leading-[1.25] tracking-[-0.02em] text-[var(--bs-ink)]">
                {item.title}
              </h3>

              <CaseFigure figure={item.figure} />

              <dl className="mt-6 grid gap-x-10 gap-y-5 md:grid-cols-2">
                {parts.map((part) => (
                  <div key={part.key}>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--bs-indigo-deep)]">
                      {part.label}
                    </dt>

                    <dd className="mt-1 max-w-[56ch] text-[15.5px] leading-[1.6] text-[var(--bs-grey-800)]">
                      {item[part.key]}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>

        <p className="mt-[34px] max-w-[66ch] border-l-2 border-[var(--bs-grey-400)] pl-4 text-[15px] leading-[1.6] text-[var(--bs-grey-600)]">
          What none of these say is that the training will prevent the next
          injury. The pattern is real and the work is appropriate. The evidence
          for the leap from one to the other is thinner than the field usually
          admits, and the report says so.
        </p>

        <div className="mt-9">
          <Link
            href="#offerings"
            className="inline-flex min-h-[52px] items-center border border-[var(--bs-ink)] bg-[var(--bs-ink)] px-[22px] font-mono text-[12px] uppercase tracking-[0.1em] text-white transition-colors hover:bg-[var(--bs-grey-800)]"
          >
            How to start
          </Link>
        </div>
      </div>
    </section>
  );
}
