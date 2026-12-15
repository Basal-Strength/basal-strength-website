// Who this is for, kept to four lines under the hero. They are written in the
// reader's voice and are nobody's words, so they carry no quotation marks: the
// real testimonials are further down the same page.
export const reasons = [
  "I want to still be doing all of this at 70.",
  "I keep getting hurt and I don\u2019t know why.",
  "I stopped for a few years, and I want back in.",
  "I am losing weight, and I don\u2019t want to lose strength with it.",
];

export function WhoFor() {
  return (
    <section
      id="who"
      aria-labelledby="who-label"
      className="border-b border-[var(--bs-grey-200)] bg-white"
    >
      <div className="mx-auto max-w-[1200px] px-8 py-[44px] max-sm:px-[18px]">
        <h2
          id="who-label"
          className="font-mono text-[11px] font-normal uppercase tracking-[0.16em] text-[var(--bs-grey-600)]"
        >
          Who this is for
        </h2>

        <ul className="mt-6 grid list-none gap-x-8 gap-y-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => (
            <li
              key={reason}
              className="border-l-2 border-[var(--bs-indigo)] pl-[14px] text-[17px] leading-[1.45] text-[var(--bs-ink)]"
            >
              {reason}
            </li>
          ))}
        </ul>

        <p className="mt-6 text-[17px] font-medium leading-[1.6] text-[var(--bs-ink)]">
          Each of these starts with knowing where you stand.
        </p>
      </div>
    </section>
  );
}
