// Launch settings: every outbound booking link and every piece of content
// that is not ready yet lives here, so nothing unfinished is scattered
// through the pages.

// Review mode marks unfinished pieces on the page. It is on in local
// development and on Vercel preview deployments, and off in production.
// REVIEW=1 turns it on anywhere, so a separate Vercel project can serve a
// review copy from its production address: banner and placeholders shown,
// search engines blocked.
export const REVIEW: boolean =
  process.env.REVIEW === "1" ||
  (process.env.VERCEL_ENV
    ? process.env.VERCEL_ENV !== "production"
    : process.env.NODE_ENV !== "production");

// The inquiry form the site linked to before launch. A booking link that has
// not been filled in falls back to it in production, so no button is dead.
export const INQUIRY_FORM = "https://form.jotform.com/262526298913062";

export const CONTACT_EMAIL = "fayazjaffer@basalstrength.com";

// The one business number. Written the same way everywhere it is listed.
export const CONTACT_PHONE = "512-222-7580";
export const CONTACT_PHONE_HREF = "tel:+15122227580";

export type BookingLink = {
  // null until the real link exists.
  url: string | null;
  // What is owed, shown on the page in review mode.
  owed: string;
};

export const bookingLinks = {
  // Baseline: self-serve, on the Calendly page shared with PURE Yoga
  // (Fayaz, 2026-12-14). The same link PURE's own page books through.
  baselineBook: {
    url: "https://calendly.com/basalstrength-pureyogatexas" as string | null,
    owed: "Baseline booking form (sign, intake, pay, pick a visit). Due December 16.",
  },
  // Baseline, bought for someone else. Calendly's payment page.
  baselineGift: {
    url: "https://calendly.com/basalstrength-pureyogatexas/payments/7d617958-97d3-4929-abf2-8a7f4cc5645e" as
      string | null,
    owed: "Link to give a Baseline as a gift.",
  },
  // Assessments: a free 15-minute call. The "15 Minute Free Consult"
  // appointment schedule in Google Calendar.
  questionsCall: {
    url: "https://calendar.google.com/calendar/appointments/schedules/AcZssZ1q1tYg0RDj-DXpDRsbIdAZjHni1k7g6o51V_vQi5x0hukKE3u7AM9wubUttMiWuwbPOqnGJokd" as
      string | null,
    owed: "Calendar link for the free 15-minute call.",
  },
  // Assessments: the intake call. The client pays on the call.
  // The "Client Intake" appointment schedule in Google Calendar, 30 minutes.
  intakeCall: {
    url: "https://calendar.app.google/Nki88weXJsg5bY8u6" as string | null,
    owed: "Calendar link for the intake call.",
  },
} satisfies Record<string, BookingLink>;

export type BookingLinkKey = keyof typeof bookingLinks;

// One landing link per partner. /pure-yoga redirects to /?src=pure-yoga
// (see next.config.ts) and the tag travels into whichever booking link the
// visitor uses. A direct visitor carries no tag.
export const partnerSources = [
  "pure-yoga",
  "bodytime",
  "koda",
  "directmdaustin",
  "athletes-edge",
] as const;

// The query parameter the tag is carried in, on this site and on the
// booking links.
export const SOURCE_PARAM = "src";

// The channel that brought the visitor, beside the partner tag:
// /koda?via=ig lands on /baseline?src=koda&via=ig. Kept for the visit and
// carried into the booking links the same way as src. Any value matching
// TAG_PATTERN is accepted; these are the ones in use.
export const CHANNEL_PARAM = "via";
export const knownChannels = ["ig", "brochure", "email", "flyer"] as const;

// Every tag the site keeps for the visit and passes to the booking links.
export const TAG_PARAMS = [SOURCE_PARAM, CHANNEL_PARAM] as const;
export const TAG_PATTERN = /^[a-z0-9-]{1,40}$/;

// Visits are counted with Vercel Web Analytics (components/ui/VisitCounter,
// rendered in app/layout.tsx): page views only, cookieless, so no consent
// banner. A visit that lands with tags is recorded under a path naming them,
// /baseline/src-koda/via-ig, so the dashboard's Pages panel shows visits per
// partner and channel. Analytics must be switched on for the Vercel project.

// Testimonials: only from real clients who have agreed. Never written.
// Signed with the full name where the client agrees to it, otherwise the
// first name, and a short descriptor. Never an age: the anonymized cases on
// the home page open with one, and two of those people also gave a
// testimonial. Use each client's longer version, as they approved it.
export type Testimonial = {
  name: string;
  // A short descriptor in the client's own choice of words. Optional.
  descriptor?: string;
  // Paragraphs separated by a blank line.
  quote: string;
  // A picture the client agreed to, square, in /public/testimonials.
  photo?: string;
  photoAlt?: string;
};
export const testimonials: Testimonial[] = [];

// Where the Baseline runs. Fayaz's wording, 2026-12-09. Written once, so the
// Baseline page and its questions say the same thing.
// Dallas opens on January 21, 2027 (Fayaz, 2026-12-12). Once that day has
// passed, drop the date from BASELINE_WHERE and BASELINE_CITIES.
export const BASELINE_DALLAS_FROM = "January 21";
export const BASELINE_WHERE = `The Baseline Assessment is run at the Body Lab in PURE Yoga, in downtown Austin. From ${BASELINE_DALLAS_FROM}, it is also available at PURE Yoga in Dallas.`;

// PURE's own page for the Body Lab, linked from the Baseline page.
export const PURE_BODY_LAB_URL =
  "https://www.pureyogatexas.com/pure-body-lab/dexa-vo2";

// Where the two strength assessments run. Named on the site from 2026-12-14
// (Fayaz); before that the site did not say.
export const ASSESSMENT_WHERE =
  "The Targeted and Deep Dive sessions are run at The Michanic Shop, in Austin. Their DEXA scan is a separate step at the Body Lab in PURE Yoga, in downtown Austin.";

// Recommending other providers. Fayaz's wording, 2026-12-14. Written once, so
// every page answers it the same way.
export const RECOMMENDATIONS =
  "Only if you ask. We have a set of partner service providers we can recommend, and we take no commission for the services they offer.";

// The short form, for the line above a heading.
export const BASELINE_CITIES = `Austin · Dallas from ${BASELINE_DALLAS_FROM}`;

// Samples, each filed under the offering it shows. null until the file is on
// the site. The Baseline and Targeted samples are the same person, so the
// only thing that changes from one to the other is the offering.
export type Sample = {
  label: string;
  pages: string;
  url: string | null;
  owed: string;
};

export const samples = {
  baseline: {
    label: "Baseline sample: a man in his early forties",
    pages: "1 page",
    url: "/samples/sample-physical-capacity-baseline.pdf" as string | null,
    // The same page as a picture, 1632 by 2112.
    image: "/samples/sample-physical-capacity-baseline.png",
    owed: "Sample Baseline page.",
  },
  targeted: {
    label: "Targeted sample: the same man",
    pages: "5 pages",
    url: "/samples/sample-targeted-strength-assessment.pdf" as string | null,
    owed: "Sample Targeted report.",
  },
  report: {
    label: "Deep Dive sample: a man in his late forties",
    pages: "7 pages",
    url: "/samples/sample-strength-assessment-robert.pdf" as string | null,
    owed: "The first de-identified sample report.",
  },
  reportTwo: {
    label: "Deep Dive sample: a woman in her early forties",
    pages: "7 pages",
    url: "/samples/sample-strength-assessment-rania.pdf" as string | null,
    owed: "The second de-identified sample report.",
  },
};

// Which samples sit under which offering. The two seven-page reports are
// Deep Dive reports: both carry force under load, a staged roadmap and the
// re-measure, which only the Deep Dive includes.
export const samplesByOffering: Record<
  "baseline" | "targeted" | "deepDive",
  Sample[]
> = {
  baseline: [samples.baseline],
  targeted: [samples.targeted],
  deepDive: [samples.report, samples.reportTwo],
};
