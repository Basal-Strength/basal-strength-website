// The questions answered on the offerings and Method pages. Prices and the
// credit rule are read from lib/offerings.ts, so an answer cannot disagree
// with the cards above it.

import {
  ASSESSMENT_WHERE,
  BASELINE_WHERE,
  RECOMMENDATIONS,
} from "@/lib/launch";
import { bands, notes, offerings } from "@/lib/offerings";

export type Faq = { question: string; answer: string };

const [baseline, targeted, deepDive] = offerings;

const baselineCredit =
  notes.find((note) => note.k === "Baseline credit")?.v ?? "";

// Asked on every page that has questions, and answered the same way.
const recommendationsFaq: Faq = {
  question: "Do you recommend other services?",
  answer: RECOMMENDATIONS,
};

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
      "In the Baseline, yes: the scan is part of the 45 minute visit. In the two strength assessments the scan is a separate 20 minute step, and you can skip it if you have a scan from the last 45 days.",
  },
  {
    question: "Can I repeat the measurements later to see what changed?",
    answer:
      "The Deep Dive includes one re-measure, 12 to 16 weeks later, on the findings you worked on. We only call something a change when it clears that measure's margin of error.",
  },
  {
    question: "Where do the visit and the sessions happen?",
    answer: `${BASELINE_WHERE} ${ASSESSMENT_WHERE}`,
  },
  {
    question: "When can I book?",
    answer:
      "Visits and sessions are by appointment on weekdays, with select evening and weekend times.",
  },
];

export const methodFaqs: Faq[] = [
  {
    question: "Do you diagnose or treat?",
    answer:
      "No. We measure and report. Where something needs clinical eyes, the report says so and why. Your physician diagnoses and treats.",
  },
  {
    question: "Who are my results compared with?",
    answer:
      "Where a published group exists, each measure is ranked against people of your age and sex. Grip and lean mass are also ranked for your height. Upper body force is measured too, but there is no published group to compare it against, and the report says so.",
  },
  {
    question: "Can I take the report to my doctor?",
    answer:
      "Yes. The report is yours, and it is written so you, your physician, your physical therapist and your trainer can read the same document. When you book directly, you decide who sees it.",
  },
  {
    question: "Who runs the session, and with what equipment?",
    answer:
      "In the two strength assessments, someone with a physical therapy background runs the measurements with you. We use VALD force plates, a handheld dynamometer, a goniometer and a DEXA scan, and in the Deep Dive a sensor that reads bar speed.",
  },
  {
    question: "Do I need to have trained before?",
    answer:
      "No, for the Baseline and the Targeted assessment. The movements are scaled to what you can safely do, and none needs a maximal attempt. The Deep Dive includes lifting under load, so we confirm you have enough training behind you before you book.",
  },
  {
    question: "Do I need a referral?",
    answer:
      "No. Most people book directly. If a physician or a physical therapist sent you, tell us who, and we will build their questions into the session.",
  },
  {
    question: "What happens after the assessment?",
    answer:
      "Your results reach you within 5 business days, and we walk you through them together in a debrief. The Deep Dive includes a re-measure 12 to 16 weeks later. At the re-measure we measure the areas you were working on and say whether the change clears the measure's margin of error.",
  },
  recommendationsFaq,
  {
    question: "What if a movement is not safe for me?",
    answer:
      "We do not run it. In the two strength assessments, someone with a physical therapy background is in the room for the whole session, every movement is scaled to your ability, and the report names anything we skipped and why.",
  },
];

// The Baseline's own page. Each answer restates what the offerings data and
// the answers above already say, for the Baseline alone.
export const baselineFaqs: Faq[] = [
  {
    question: "Where does the visit happen?",
    answer: BASELINE_WHERE,
  },
  {
    question: "Do I need to bring my own scan?",
    answer:
      "No. A DEXA scan is part of the 45 minute visit. If you already have one from the last 45 days, we use yours.",
  },
  {
    question: "What if I do not have a watch or a lab result?",
    answer: bands.aerobic.text,
  },
  {
    question: "Do I need to have trained before?",
    answer:
      "No. You squeeze a hand dynamometer with each hand, we capture your shoulders and hips on video as they move through their range, and you lie still for the scan. None of it needs a maximal attempt.",
  },
  {
    question: "Who are my results compared with?",
    answer:
      "Where a published group exists, each measure is ranked against people of your age and sex. Grip and lean mass are also ranked for your height. Range of motion is not ranked.",
  },
  {
    question: "When do I get my results?",
    answer:
      "Within 5 business days of your visit. We then walk you through them together in a 30 minute debrief by video.",
  },
  {
    question: "What does the one-on-one debrief look like?",
    answer:
      "It is a 30 minute video call, one-on-one, with someone who has a physical fitness background and in-depth knowledge of the assessment data. We go through your one page report together: where you stand in each of the four areas, what each rating means and where to focus. You leave with a suggested next 90 days.",
  },
  recommendationsFaq,
  {
    question: `Does the ${baseline.price} count toward a strength assessment?`,
    answer: baselineCredit,
  },
];
