// What search engines and AI models are told about the site, written once.
// Page titles, descriptions, canonical links, social previews and the
// structured data all read from here and from lib/offerings.ts, so they
// cannot disagree with the pages.

import type { Metadata } from "next";
import { CONTACT_EMAIL, CONTACT_PHONE, PROFILES } from "@/lib/launch";
import { offerings } from "@/lib/offerings";

export const SITE_URL = "https://www.basalstrength.com";
export const SITE_NAME = "Basal Strength";
export const FOUNDER_NAME = "Fayaz Jaffer";

// The home page title and description. The description is the same sentence
// the Google Business Profile opens with.
export const HOME_TITLE =
  "Physical Capacity and Strength Assessment | Austin, Texas";
export const HOME_DESCRIPTION =
  "Basal Strength measures body composition, strength and movement for adults in Austin, Texas, with strength measured in depth. From $300.";

export const BUSINESS_ID = `${SITE_URL}/#business`;
export const FOUNDER_ID = `${SITE_URL}/about#founder`;

// Where each offering is run. The Baseline is also in Dallas; the two
// strength assessments are in Austin only.
const AUSTIN = { "@type": "City", name: "Austin, Texas" };
const DALLAS = { "@type": "City", name: "Dallas, Texas" };

// The image a link to the site shows when it is shared: the logo on black,
// 1200 by 630. One image for every page.
const SOCIAL_IMAGE = {
  url: "/social-preview.png",
  width: 1200,
  height: 630,
  alt: SITE_NAME,
};

// Every page lists its path here once. The sitemap is built from this list.
export const PAGES = {
  home: "/",
  offerings: "/offerings",
  baseline: "/baseline",
  method: "/method",
  about: "/about",
  physicianView: "/stories/why-strength-belongs-in-the-doctors-office",
  policies: "/policies",
} as const;

type PageMeta = {
  title: string;
  description: string;
  path: string;
  // "article" for a dated piece, "website" for everything else.
  type?: "website" | "article";
  publishedTime?: string;
};

// Title, description, canonical link and social preview for one page.
// A page's own social preview replaces the site's, so each one is complete.
export function pageMeta({
  title,
  description,
  path,
  type = "website",
  publishedTime,
}: PageMeta): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "en_US",
      type,
      images: [SOCIAL_IMAGE],
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [SOCIAL_IMAGE],
    },
  };
}

// "$1,500" -> "1500"
function priceNumber(price: string): string {
  return price.replace(/[^0-9.]/g, "");
}

// The business, as structured data. No street address: sessions are by
// appointment and the address is not public.
export function businessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": BUSINESS_ID,
    name: SITE_NAME,
    url: SITE_URL,
    description:
      "Basal Strength measures physical capacity for adults in Austin, Texas: body composition, strength and movement, with strength measured in depth.",
    telephone: `+1-${CONTACT_PHONE}`,
    email: CONTACT_EMAIL,
    logo: `${SITE_URL}/basal-mark.png`,
    image: `${SITE_URL}${SOCIAL_IMAGE.url}`,
    priceRange: "$300 to $1,500",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Austin",
      addressRegion: "TX",
      addressCountry: "US",
    },
    areaServed: [AUSTIN, DALLAS],
    sameAs: PROFILES.map((profile) => profile.url),
    founder: {
      "@type": "Person",
      "@id": FOUNDER_ID,
      name: FOUNDER_NAME,
      jobTitle: "Founder",
      url: `${SITE_URL}${PAGES.about}`,
    },
  };
}

// The founder, as a person. The description is his own wording (2026-12-18).
export function founderSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": FOUNDER_ID,
    name: FOUNDER_NAME,
    jobTitle: "Founder",
    worksFor: { "@id": BUSINESS_ID },
    url: `${SITE_URL}${PAGES.about}`,
    description:
      "Founder of Basal Strength, former advisor to Fortune 100 companies and later in life dad.",
  };
}

// The three offerings with their prices, read from lib/offerings.ts.
export function offeringsSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    "@id": `${SITE_URL}/offerings#catalog`,
    name: "Basal Strength assessments",
    url: `${SITE_URL}${PAGES.offerings}`,
    itemListElement: offerings.map((offering) => ({
      "@type": "Offer",
      name: offering.name,
      price: priceNumber(offering.price),
      priceCurrency: "USD",
      url: `${SITE_URL}${PAGES.offerings}`,
      seller: { "@id": BUSINESS_ID },
      itemOffered: {
        "@type": "Service",
        name: offering.name,
        description: `${offering.different} ${offering.get}`,
        provider: { "@id": BUSINESS_ID },
        areaServed: offering.key === "baseline" ? [AUSTIN, DALLAS] : [AUSTIN],
      },
    })),
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}
