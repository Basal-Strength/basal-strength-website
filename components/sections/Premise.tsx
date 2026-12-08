const messages = [
  {
    title:
      "One of the best indicators we have of how we function and how we age.",
    body:
      "How much force you can produce, how fast, and how evenly between sides predicts how you will move at seventy better than most of what is on a standard panel.",
  },
  {
    title: "Made measurable, like the rest of your health.",
    body:
      "A physical covers your heart, your blood, sometimes your VO2. What your body can actually produce is not on the panel. We put it there: a number with a source, tracked over time, that your doctor can read.",
  },
];

export function Premise() {
  return (
    <section
      id="why"
      className="scroll-mt-16 border-b border-[var(--bs-grey-200)] bg-[var(--bs-grey-50)]"
    >
      <div className="mx-auto max-w-[1200px] px-8 py-[86px] max-sm:px-[18px]">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--bs-grey-600)]">
          § 01 · Why strength
        </span>

        <h2
          className="mt-[18px] max-w-[19ch] text-[clamp(30px,4vw,54px)] uppercase leading-[0.95] tracking-[-0.01em]"
          style={{
            fontFamily: "var(--font-antonio), Antonio, sans-serif",
            fontWeight: 600,
          }}
        >
          Your strength can change without you noticing.
        </h2>

        <div className="mt-[28px] flex max-w-[64ch] flex-col gap-[16px] text-[17px] leading-[1.6] text-[var(--bs-grey-800)]">
          <p>
            Strength is not one thing. The parts of it fall away at different
            speeds, and the first ones to go are not the ones you would notice.
          </p>

          <p>
            The curve starts in your forties. It does not hurt, and it does not
            show in the mirror. After sixty it steepens.
          </p>

          <p>
            The early signs are ordinary enough to miss: moving a little
            slower, stairs taking a bit more, downhill walking becoming the
            harder direction.
          </p>

          <p>
            All of it responds to training at any age. The earlier you see it,
            the more room you have.
          </p>
        </div>

        <div className="mt-10 grid max-w-[980px] gap-px border border-[var(--bs-grey-200)] bg-[var(--bs-grey-200)] md:grid-cols-2">
          {messages.map((message) => (
            <div key={message.title} className="bg-white px-7 py-7">
              <h3 className="text-[20px] font-semibold leading-[1.3] tracking-[-0.01em] text-[var(--bs-ink)]">
                {message.title}
              </h3>

              <p className="mt-3 text-[15.5px] leading-[1.6] text-[var(--bs-grey-600)]">
                {message.body}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-8 max-w-[64ch] text-[17px] leading-[1.6] text-[var(--bs-grey-800)]">
          Physical capacity is the whole picture: body composition, aerobic
          fitness, strength and movement. Strength is the part we measure in
          depth. The Baseline shows you where you stand on all four, on one
          page. The assessments go deep on strength.
        </p>
      </div>
    </section>
  );
}
