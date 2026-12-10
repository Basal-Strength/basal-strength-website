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
  // Baseline: self-serve. Sign, intake, pay, pick a visit.
  baselineBook: {
    url: null,
    owed: "Baseline booking form (sign, intake, pay, pick a visit). Due December 16.",
  },
  // Assessments: a free 15-minute call.
  questionsCall: {
    url: null,
    owed: "Calendar link for the free 15-minute call.",
  },
  // Assessments: the intake call. The client pays on the call.
  intakeCall: {
    url: null,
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
  "dr-garrett",
  "athletes-edge",
] as const;

// The query parameter the tag is carried in, on this site and on the
// booking links.
export const SOURCE_PARAM = "src";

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
export const BASELINE_WHERE =
  "The Baseline Assessment is run at the Body Lab in PURE Yoga, in downtown Austin.";

// Samples shown on the Method page. null until the file is on the site.
export const samples = {
  report: {
    label: "Sample report: a man in his late forties",
    url: "/samples/sample-strength-assessment-robert.pdf" as string | null,
    owed: "The first de-identified sample report.",
  },
  reportTwo: {
    label: "Sample report: a woman in her early forties",
    url: "/samples/sample-strength-assessment-rania.pdf" as string | null,
    owed: "The second de-identified sample report.",
  },
  baseline: {
    label: "Sample Baseline: a man in his early forties",
    url: "/samples/sample-physical-capacity-baseline.pdf" as string | null,
    // The same page as a picture, 1632 by 2112.
    image: "/samples/sample-physical-capacity-baseline.png",
    owed: "Sample Baseline page.",
  },
};
