import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/sections/Footer";
import { Placeholder } from "@/components/ui/Placeholder";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
} from "@/lib/launch";
import { pageMeta, PAGES } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Policies and contact · Basal Strength",
  description:
    "Refunds and no-shows, the privacy notice, and how to reach Basal Strength.",
  path: PAGES.policies,
});

// Shown on the live site only if a policy's wording is still missing.
const pending = (
  <p>
    The wording is being finalised. Email {CONTACT_EMAIL} with any question in
    the meantime.
  </p>
);

const sections = [
  {
    id: "refunds",
    title: "Refunds and no-shows",
    owed: "Refund and no-show rule. Wording to come after December 8.",
  },
  {
    id: "privacy",
    title: "Privacy notice",
    owed: "Privacy notice and agreement wording, from the attorney. Due December 14 to 16.",
  },
];

export default function PoliciesPage() {
  return (
    <>
      <Header />

      <main>
        <section className="border-b border-[var(--bs-grey-200)] bg-white">
          <div className="mx-auto max-w-[1200px] px-8 py-[86px] max-sm:px-[18px]">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--bs-grey-600)]">
              Basal Strength
            </span>

            <h1
              className="mt-[18px] max-w-[19ch] text-[clamp(30px,4vw,54px)] font-semibold uppercase leading-[0.95] tracking-[-0.01em] text-[var(--bs-ink)]"
              style={{
                fontFamily: "var(--font-antonio), Antonio, sans-serif",
              }}
            >
              Policies and contact
            </h1>

            <div className="mt-12 grid max-w-[820px] gap-[44px]">
              {sections.map((section) => (
                <div
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24"
                >
                  <h2 className="mb-3 text-[22px] font-semibold tracking-[-0.02em] text-[var(--bs-ink)]">
                    {section.title}
                  </h2>

                  <div className="text-[15.5px] leading-[1.6] text-[var(--bs-grey-600)]">
                    <Placeholder owed={section.owed} fallback={pending} />
                  </div>
                </div>
              ))}

              <div id="contact-details" className="scroll-mt-24">
                <h2 className="mb-3 text-[22px] font-semibold tracking-[-0.02em] text-[var(--bs-ink)]">
                  Contact
                </h2>

                <div className="space-y-2 text-[15.5px] leading-[1.6] text-[var(--bs-grey-600)]">
                  <p>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="font-mono text-[14px] text-[var(--bs-ink)] underline underline-offset-4"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </p>
                  <p>
                    <a
                      href={CONTACT_PHONE_HREF}
                      className="font-mono text-[14px] text-[var(--bs-ink)] underline underline-offset-4"
                    >
                      {CONTACT_PHONE}
                    </a>
                  </p>
                  <p>Austin, Texas. By appointment.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
