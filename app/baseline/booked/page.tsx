import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/sections/Footer";
import { baselineChangeRule } from "@/lib/policies";
import { BookLink } from "@/components/ui/BookLink";
import { Placeholder } from "@/components/ui/Placeholder";
import {
  bookingLinks,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
} from "@/lib/launch";
import { notes, offerings } from "@/lib/offerings";
import { PAGES } from "@/lib/seo";

// The page the Baseline booking form sends someone to once they have paid
// and picked a visit. It is not in the sitemap and asks search engines not to
// index it. The booking form should redirect here with the visitor's src and
// via tags on the address, so the visit counter records a booking per partner
// and channel (/baseline/booked/src-koda/via-ig).

const baseline = offerings.find((offering) => offering.key === "baseline")!;
const credit = notes.find((note) => note.k === "Baseline credit")?.v ?? "";

export const metadata: Metadata = {
  title: { absolute: "You're booked · Basal Strength" },
  description: "Your Baseline is booked. What happens next.",
  robots: { index: false, follow: false },
};

const antonio = { fontFamily: "var(--font-antonio), Antonio, sans-serif" };

const next: {
  number: string;
  when: string;
  title: string;
  text: string;
  list?: string[];
  owed?: string;
}[] = [
  {
    number: "01",
    when: "Now",
    title: "Check your email",
    text: "A confirmation with your visit time and the address is on its way. If it has not arrived in ten minutes, look in spam, then call or email us.",
    owed: "Confirmation email: what it says, who sends it (the booking form or the scheduler), and that it carries the address.",
  },
  {
    number: "02",
    when: "Before your visit",
    title: "Get ready for the visit",
    text: "Forty-five minutes, start to finish.",
    list: [
      "Wear clothes you can move in, with no metal: no zips, buttons, underwire or jewelry.",
      "Finish the questionnaire if you have not yet. It takes about ten minutes.",
      "If you have a VO2 max from a watch or a lab, bring the number and the date.",
      "If you might be pregnant, tell us before the visit.",
    ],
    owed: "Check this list against the studio's own scan instructions (recent contrast or barium studies, pregnancy screen).",
  },
  {
    number: "03",
    when: "Within 5 business days",
    title: "Your page and the debrief",
    text: "Your one-page view of where you stand reaches you within 5 business days of your visit, with a link to book your 30 minute debrief by video. We walk you through it together.",
  },
];

export default function BookedPage() {
  return (
    <>
      <Header />

      <main>
        <section className="bg-[var(--bs-ink)] text-white">
          <div className="mx-auto max-w-[1200px] px-8 pb-[72px] pt-[86px] max-sm:px-[18px]">
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--bs-indigo)]">
              {baseline.name} · Booking confirmed
            </div>

            <h1
              className="mt-[26px] max-w-[17ch] text-[clamp(38px,5.2vw,72px)] uppercase leading-[0.95] tracking-[-0.01em]"
              style={antonio}
            >
              You&rsquo;re booked
            </h1>

            <p className="mt-[30px] max-w-[620px] text-[20px] leading-[1.55] text-[var(--bs-grey-200)]">
              Thank you. We look forward to seeing you. Here is what happens
              between now and your debrief.
            </p>

            <dl className="mt-[34px] grid max-w-[760px] gap-px border border-[var(--bs-grey-800)] bg-[var(--bs-grey-800)] sm:grid-cols-3">
              {[
                { k: "Your visit", v: "45 minutes" },
                { k: "Your page", v: "5 business days" },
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
          </div>
        </section>

        <section className="border-b border-[var(--bs-grey-200)] bg-[var(--bs-grey-50)]">
          <div className="mx-auto max-w-[1200px] px-8 py-[86px] max-sm:px-[18px]">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--bs-grey-600)]">
              What happens next
            </span>

            <h2
              className="mt-[18px] max-w-[19ch] text-[clamp(30px,4vw,54px)] font-semibold uppercase leading-[0.95] tracking-[-0.01em] text-[var(--bs-ink)]"
              style={antonio}
            >
              Three things, in order
            </h2>

            <div className="mt-12 grid gap-px border border-[var(--bs-grey-200)] bg-[var(--bs-grey-200)] md:grid-cols-3">
              {next.map((step) => (
                <article
                  key={step.number}
                  className="flex min-h-[260px] flex-col bg-white px-6 py-7"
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

                  {step.list && (
                    <ul className="mt-2 list-disc pl-[18px] text-[14.5px] leading-[1.6] text-[var(--bs-grey-600)] marker:text-[var(--bs-indigo)]">
                      {step.list.map((item) => (
                        <li key={item}>{item}</li>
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

        <section className="border-b border-[var(--bs-grey-200)] bg-white">
          <div className="mx-auto grid max-w-[1200px] gap-x-16 gap-y-10 px-8 py-[86px] max-sm:px-[18px] lg:grid-cols-2">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--bs-grey-600)]">
                Need to change something
              </span>

              <p className="mt-[18px] max-w-[30ch] text-[clamp(24px,2.6vw,34px)] font-medium leading-[1.25] tracking-[-0.015em] text-[var(--bs-ink)]">
                To move your visit, call or email us.
              </p>

              <p className="mt-6 font-mono text-[12px] uppercase tracking-[0.1em] text-[var(--bs-ink)]">
                <a href={CONTACT_PHONE_HREF} className="hover:underline">
                  {CONTACT_PHONE}
                </a>{" "}
                ·{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="hover:underline">
                  {CONTACT_EMAIL}
                </a>
              </p>

              <dl className="mt-6 grid max-w-[44ch] gap-4 text-[15px] leading-[1.55]">
                {baselineChangeRule.map((line) => (
                  <div key={line.k}>
                    <dt className="font-semibold text-[var(--bs-ink)]">
                      {line.k}
                    </dt>
                    <dd className="text-[var(--bs-grey-600)]">{line.v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:border-l lg:border-[var(--bs-grey-200)] lg:pl-12">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--bs-grey-600)]">
                Know someone who would want one
              </span>

              <p className="mt-[18px] max-w-[52ch] text-[17px] leading-[1.6] text-[var(--bs-grey-800)]">
                Send them this page, or give them a Baseline of their own.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href={PAGES.baseline}
                  className="inline-flex min-h-[48px] items-center border border-[var(--bs-ink)] px-[18px] font-mono text-[11.5px] uppercase tracking-[0.1em] text-[var(--bs-ink)] transition-colors hover:bg-[var(--bs-grey-100)]"
                >
                  About the Baseline
                </Link>

                {bookingLinks.baselineGift.url && (
                  <BookLink
                    href={bookingLinks.baselineGift.url}
                    className="inline-flex min-h-[48px] items-center bg-[var(--bs-ink)] px-[18px] font-mono text-[11.5px] uppercase tracking-[0.1em] text-white transition-opacity hover:opacity-90"
                  >
                    Give a Baseline
                  </BookLink>
                )}
              </div>

              <p className="mt-8 max-w-[52ch] text-[14.5px] leading-[1.6] text-[var(--bs-grey-600)]">
                {credit}
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
