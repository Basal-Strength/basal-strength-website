import { JsonLd } from "@/components/ui/JsonLd";
import type { Faq } from "@/lib/faqs";
import { faqSchema } from "@/lib/seo";

// A page's own questions, with the structured data that goes with them.
// Laid out like the home page's FAQ.
export function PageFaqs({ title, faqs }: { title: string; faqs: Faq[] }) {
  return (
    <section
      id="faq"
      className="border-b border-[var(--bs-grey-200)] bg-white"
    >
      <JsonLd data={faqSchema(faqs)} />

      <div className="mx-auto max-w-[1200px] px-8 py-[86px] max-sm:px-[18px]">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--bs-grey-600)]">
          FAQ
        </span>

        <h2
          className="mt-[18px] max-w-[19ch] text-[clamp(30px,4vw,54px)] uppercase leading-[0.95] tracking-[-0.01em]"
          style={{
            fontFamily: "var(--font-antonio), Antonio, sans-serif",
            fontWeight: 600,
          }}
        >
          {title}
        </h2>

        <div className="mt-[30px] grid max-w-[820px] gap-[26px]">
          {faqs.map((faq) => (
            <div key={faq.question}>
              <h3 className="mb-2 text-[18px] font-semibold text-[var(--bs-ink)]">
                {faq.question}
              </h3>

              <p className="text-[15.5px] leading-[1.6] text-[var(--bs-grey-600)]">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
