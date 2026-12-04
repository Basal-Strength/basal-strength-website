// The questions answered on the offerings and Method pages. Prices and the
// credit rule are read from lib/offerings.ts, so an answer cannot disagree
// with the cards above it. The home page's own questions are in
// components/sections/FAQ.tsx.

import { notes, offerings } from "@/lib/offerings";

export type Faq = { question: string; answer: string };

const [baseline, targeted, deepDive] = offerings;

const baselineCredit =
  notes.find((note) => note.k === "Baseline credit")?.v ?? "";

export const offeringsFaqs: Faq[] = [
  {
    question: "What does it cost?",
    answer: `The ${baseline.name} is ${baseline.price}, the ${targeted.name} is ${targeted.price} and the ${deepDive.name} is ${deepDive.price}. ${baselineCredit}`,
  },
  {
    question: "Do I have to join a membership or a training program?",
    answer:
      "No. Each one is a single purchase. There is no membership, and we do not sell training.",
  },
  {
    question:
      "Are the scan and the strength measurements done in one appointment?",
    answer:
      "In the Baseline, yes: the scan is part of the 45 minute visit. In the two assessments the scan is a separate 20 minute step, and you can skip it if you have a scan from the last 45 days.",
  },
  {
    question: "Can I repeat the measurements later to see what changed?",
    answer:
      "The Deep Dive includes one re-measure, 12 to 16 weeks later, on the findings you worked on. We only call something a change when it clears that measure's margin of error.",
  },
  {
    question: "When can I book a session?",
    answer:
      "Sessions are by appointment on weekdays, with select evening and weekend times.",
  },
];

export const methodFaqs: Faq[] = [
  {
    question: "Who are my results compared with?",
    answer:
      "Each measure is placed twice: against people of your age and sex, and against people of your size. Upper body force is measured too, but there is no published group to compare it against, and the report says so.",
  },
  {
    question: "Can I take the report to my doctor?",
    answer:
      "Yes. The report is yours, and it is written so you, your physician, your physical therapist and your trainer can read the same document. When you book directly, you decide who sees it.",
  },
  {
    question: "Who runs the session, and with what equipment?",
    answer:
      "In the two assessments, someone with a physical therapy background runs the measurements with you. We use VALD force plates, a handheld dynamometer, a goniometer and a DEXA scan, and in the Deep Dive a sensor that reads bar speed.",
  },
  {
    question: "Do I need to have trained before?",
    answer:
      "No, for the Baseline and the Targeted assessment. The movements are scaled to what you can safely do, and none needs a maximal attempt. The Deep Dive includes lifting under load, so we confirm you have enough training behind you before you book.",
  },
];
