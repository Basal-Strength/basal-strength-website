// How the assessment works with the care a person already has. Also read by
// /llms.txt, so the two cannot disagree.
export const fits = [
  {
    title: "A report your doctor can act on.",
    body: "Every ranking names the group you are compared with. Where no published group exists, the report says so. Where something needs clinical eyes, the report says so and why. We measure. Your physician diagnoses and treats. You decide who sees it.",
  },
  {
    title: "Your trainer or physical therapist builds the program on it.",
    body: "The report puts the work in order: what first, what is bounded, what can wait. They build the plan. If you do not have someone, ask us. We have a set of partner service providers we can recommend.",
  },
  {
    title: "Nobody takes a cut.",
    body: "We take no commission and no referral fee from anyone we recommend, and nobody pays us for clients. We are paid for the assessment, and nothing else.",
  },
  {
    title: "Every movement is scaled to you.",
    body: "In the two strength assessments, someone with a physical therapy background is in the room throughout and decides what is safe before anything is loaded. If a movement is not right for you, we skip it and the report says which and why.",
  },
  {
    title: "The numbers are ones we can stand behind.",
    body: "Where an effort was held below full to protect you, the report says so, and reads the number as at least what you can produce. At the re-measure we only call it a change when it clears the margin of error.",
  },
  {
    title: "Fine is an answer.",
    body: "If you are already where you need to be, the report says so and tells you what to hold.",
  },
];

export function HowItFits() {
  return (
    <section
      id="fits"
      className="scroll-mt-16 border-b border-[var(--bs-grey-200)] bg-white"
    >
      <div className="mx-auto max-w-[1200px] px-8 py-[86px] max-sm:px-[18px]">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--bs-grey-600)]">
          § 04 · How it fits
        </span>

        <h2
          className="mt-[18px] max-w-[22ch] text-[clamp(30px,4vw,54px)] uppercase leading-[0.95] tracking-[-0.01em]"
          style={{
            fontFamily: "var(--font-antonio), Antonio, sans-serif",
            fontWeight: 600,
          }}
        >
          How this fits with your doctor and your trainer.
        </h2>

        <p className="mt-[28px] max-w-[64ch] text-[17px] leading-[1.6] text-[var(--bs-grey-800)]">
          The assessment slots into the care you already have. Nobody is
          replaced, and nobody is paying us to send you their way.
        </p>

        <div className="mt-10 grid max-w-[1000px] gap-x-12 gap-y-8 md:grid-cols-2">
          {fits.map((fit, index) => (
            <div
              key={fit.title}
              className="border-t border-[var(--bs-grey-200)] pt-5"
            >
              <span
                className="text-[22px] font-semibold leading-none text-[var(--bs-grey-400)]"
                style={{
                  fontFamily: "var(--font-antonio), Antonio, sans-serif",
                }}
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3 className="mt-2 text-[19px] font-semibold leading-[1.3] text-[var(--bs-ink)]">
                {fit.title}
              </h3>

              <p className="mt-2 text-[15.5px] leading-[1.6] text-[var(--bs-grey-600)]">
                {fit.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
