// A plain-text summary of the site for AI models, served at /llms.txt.
// Every fact is read from the same files the pages use, so a price or a
// policy changed there changes here.

import { fits } from "@/components/sections/HowItFits";
import { firstFaqs, methodFaqs, offeringsFaqs } from "@/lib/faqs";
import { CONTACT_EMAIL, CONTACT_PHONE } from "@/lib/launch";
import { bands, notes, offerings, resultsLine } from "@/lib/offerings";
import { PAGES, SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

function note(key: string): string {
  return notes.find((entry) => entry.k === key)?.v ?? "";
}

function build(): string {
  const lines: string[] = [
    "# Basal Strength",
    "",
    "> Basal Strength measures physical capacity for adults in Austin, Texas: body composition, strength and movement, with strength measured in depth.",
    "",
    "Basal Strength is an assessment service in Austin, Texas. Sessions are by appointment. It measures and reports. It does not diagnose, treat or write training programs. The findings are written for the client and for the people who treat and train them: a physician, a physical therapist, a trainer.",
    "",
    "## The three offerings",
    "",
  ];

  for (const offering of offerings) {
    lines.push(`### ${offering.name}: ${offering.price}`);
    lines.push("");
    lines.push(offering.different);
    lines.push("");
    lines.push("What it involves:");
    for (const step of offering.entails) {
      lines.push(`- ${step.time ? `${step.time}: ` : ""}${step.what}`);
    }
    lines.push("");
    lines.push(`What you get: ${offering.get}`);
    if (offering.aside) lines.push("", offering.aside);
    lines.push("");
  }

  lines.push(
    "## How it works",
    "",
    `- Results: ${resultsLine}`,
    `- How you are compared: ${bands.compared.text}`,
    `- Aerobic fitness: ${bands.aerobic.text}`,
    `- The roadmap: ${note("Roadmap")}`,
    `- The re-measure: ${note("Re-measure")}`,
    `- Baseline credit: ${note("Baseline credit")}`,
    `- Who runs it: ${bands.run.lines[1].text}`,
    "",
    "## How it fits with your doctor and your trainer",
    "",
  );

  for (const fit of fits) {
    lines.push(`- ${fit.title} ${fit.body}`);
  }

  lines.push("", "## Questions and answers", "");

  for (const faq of [...firstFaqs, ...offeringsFaqs, ...methodFaqs]) {
    lines.push(`### ${faq.question}`, "", faq.answer, "");
  }

  lines.push(
    "## Pages",
    "",
    `- [Home](${SITE_URL}${PAGES.home})`,
    `- [What each offering measures and costs](${SITE_URL}${PAGES.offerings})`,
    `- [The Basal Baseline, on its own](${SITE_URL}${PAGES.baseline})`,
    `- [How the assessment works](${SITE_URL}${PAGES.method})`,
    `- [About the founder](${SITE_URL}${PAGES.about})`,
    `- [Why strength belongs in the doctor's office, a conversation with Dr. Zain Hakeem](${SITE_URL}${PAGES.physicianView})`,
    `- [Policies and contact](${SITE_URL}${PAGES.policies})`,
    "",
    "## Contact",
    "",
    `- Email: ${CONTACT_EMAIL}`,
    `- Phone: ${CONTACT_PHONE}`,
    "- Location: Austin, Texas. By appointment.",
    "",
  );

  return lines.join("\n");
}

export function GET() {
  return new Response(build(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
