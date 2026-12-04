import Link from "next/link";

const cases = [
  {
    tone: "prioritize",
    label: "Prioritize",
    title: "Less muscle for his height than most men his age",
    body:
      "Forty-seven. He walks twice a day and gets to the gym every couple of weeks. At seventy he wants to be hiking with his grandchildren and strong enough to lift a person if he had to. For his height, the scan ranked the muscle in his arms and legs at the 17th percentile among men his age. His grip ranked below the middle in both hands.",
    change:
      "Lifting to build muscle goes first, ahead of the rest of his list.",
  },
  {
    tone: "prioritize",
    label: "Prioritize",
    title: "Even on two legs, and the left behind on its own",
    body:
      "Forty-seven. He runs five miles three or four times a week, and an old left knee injury limits his skiing. Jumping from both feet, his legs pushed off evenly: 248 pounds of force on the left, 250 on the right. One leg at a time, the left pulled 8.7 percent less and was the less steady to stand on with his eyes closed.",
    change:
      "One-leg strength and balance work for the left, and a clinician's look at the knee.",
  },
  {
    tone: "prioritize",
    label: "Prioritize",
    title: "Her right leg was as strong as the left, and less steady",
    body:
      "Forty-one. She runs, skis and lifts, and she wants to keep her balance into her later decades. Standing on one leg, her right foot moved further than the left, most with her eyes closed. Stepping down from a low box, the right took longer to settle on all four landings. Pulling on one leg, the right produced slightly more force than the left.",
    change:
      "Balance practice on one leg most days, with more time on the right.",
  },
  {
    tone: "prioritize",
    label: "Start now",
    title: "Equal strength in each leg, and the right doing more of the work",
    body:
      "Thirty. He lifts four or five days a week and sprints. One leg at a time, his legs pushed equally hard. Jumping from both feet, the right led on every jump, by about 13 percent. Holding a squat against a fixed bar, the left pushed less on every effort.",
    change:
      "One-leg jumps and one-leg strength work, so the left does its share.",
  },
];

export function VisualSummary() {
  return (
    <section
      id="findings"
      className="border-b border-[var(--bs-grey-200)] bg-[var(--bs-grey-50)]"
    >
      <div className="mx-auto max-w-[1200px] px-8 py-[86px] max-sm:px-[18px]">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--bs-grey-600)]">
          § 05 · Opportunities
        </span>

        <h2
          className="mt-[18px] max-w-[19ch] text-[clamp(30px,4vw,54px)] uppercase leading-[0.95] tracking-[-0.01em]"
          style={{
            fontFamily: "var(--font-antonio), Antonio, sans-serif",
            fontWeight: 600,
          }}
        >
          Which side, in which position, by how much.
        </h2>

        <div className="mt-[28px] max-w-[64ch]">
          <p className="text-[17px] leading-[1.6] text-[var(--bs-grey-800)]">
            A finding is only useful if it is specific enough to act on. Four
            of them, anonymized.
          </p>
        </div>

        <div className="mt-12 flex flex-col">
          {cases.map((item) => (
            <div
              key={item.title}
              className="grid grid-cols-[150px_1fr] gap-7 border-t border-[var(--bs-grey-200)] py-[34px] max-[760px]:grid-cols-1"
            >
              <span
                className={[
                      "self-start justify-self-start px-[10px] py-[6px] font-mono text-[10px] uppercase tracking-[0.12em]",
                  item.tone === "track"
                    ? "bg-[var(--bs-warn-soft)] text-[var(--bs-warn)]"
                    : "bg-[var(--bs-indigo-soft)] text-[var(--bs-indigo-deep)]",
                ].join(" ")}
              >
                {item.label}
              </span>

              <div>
                <h3 className="max-w-[24ch] text-[24px] font-semibold leading-[1.25] tracking-[-0.02em] text-[var(--bs-ink)]">
                  {item.title}
                </h3>

                <p className="mt-3 max-w-[66ch] text-[15.5px] leading-[1.6] text-[var(--bs-grey-600)]">
                  {item.body}
                </p>

                <div className="mt-3 max-w-[66ch] text-[15.5px] leading-[1.6] text-[var(--bs-ink)]">
                  <span className="mb-1 block font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--bs-grey-400)]">
                    What it changes
                  </span>

                  {item.change}
                </div>
              </div>
            </div>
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
            Book an assessment
          </Link>
        </div>
      </div>
    </section>
  );
}