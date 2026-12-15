// The three offerings, written once. The home page cards and the coverage
// grid on /offerings both read from here, so they cannot disagree.

import {
  ASSESSMENT_WHERE,
  BASELINE_DALLAS_FROM,
  BASELINE_WHERE,
  RECOMMENDATIONS,
  type BookingLinkKey,
} from "@/lib/launch";

export type OfferingKey = "baseline" | "targeted" | "deepDive";

export type Offering = {
  key: OfferingKey;
  name: string;
  price: string;
  credit: string;
  quote: string;
  different: string;
  entails: { time?: string; what: string }[];
  get: string;
  aside?: string;
  buttons: {
    label: string;
    note?: string;
    link: BookingLinkKey;
    primary?: boolean;
  }[];
};

export const offerings: Offering[] = [
  {
    key: "baseline",
    name: "Physical Capacity Baseline",
    price: "$300",
    credit: "Complete on its own",
    quote: "I want to know where I stand across my body.",
    different:
      "One visit places you across body composition, strength and movement, with aerobic fitness brought in from your watch or a lab result.",
    entails: [
      { what: "An online questionnaire" },
      {
        time: "45 min",
        what: `Visit at PURE Yoga in Austin, or in Dallas from ${BASELINE_DALLAS_FROM}, including a DEXA scan if you do not have one from the last 45 days`,
      },
      { time: "30 min", what: "Debrief, by video" },
    ],
    get: "A one page view of where you stand across the four areas, where to focus, and a 30 minute debrief.",
    aside: "If nothing here raises a question, this is where it stops.",
    buttons: [{ label: "Book now", link: "baselineBook", primary: true }],
  },
  {
    key: "targeted",
    name: "Targeted Strength Assessment",
    price: "$900",
    credit: "Includes everything in the Baseline",
    quote:
      "I want to know how strong I actually am, and what is holding me back.",
    different:
      "Goes from where you stand to why. Strength is measured directly, upper body and lower, concentrated on your goal or your injury, and you leave with a roadmap.",
    entails: [
      { time: "30 min", what: "Intake call" },
      {
        time: "20 min",
        what: "DEXA scan at PURE Yoga, if you do not have one from the last 45 days",
      },
      { time: "1 hour", what: "Strength assessment at The Michanic Shop" },
      { time: "30 min", what: "Debrief, by video" },
    ],
    get: "A short report: where you stand, the top findings, what to work on and with whom. A 30 minute debrief.",
    buttons: [
      {
        label: "I have questions",
        note: "A free 15 minute call",
        link: "questionsCall",
      },
      {
        label: "I'm ready to book",
        note: "An intake call. You pay on the call.",
        link: "intakeCall",
        primary: true,
      },
    ],
  },
  {
    key: "deepDive",
    name: "Deep Dive Strength Assessment",
    price: "$1,500",
    credit: "Includes everything in the Targeted assessment",
    quote:
      "I want the whole picture of my strength: how it holds up when I move, what is holding me back, and whether working on it changes anything.",
    different:
      "Everything in the Targeted assessment, plus your strength in motion under load, each limb read on its own, and a re-measure to see whether the work changed anything.",
    entails: [
      { time: "30 min", what: "Intake call" },
      {
        time: "20 min",
        what: "DEXA scan at PURE Yoga, if you do not have one from the last 45 days",
      },
      { time: "2 hours", what: "Strength assessment at The Michanic Shop" },
      { time: "45 min", what: "Debrief, by video" },
    ],
    get: "The Strength Assessment Report and Appendix as PDFs, a 45 minute debrief, and the re-measure.",
    aside:
      "Lifting under load takes a level of training behind you. We confirm you qualify before booking.",
    buttons: [
      {
        label: "I have questions",
        note: "A free 15 minute call",
        link: "questionsCall",
      },
      {
        label: "I'm ready to book",
        note: "An intake call. You pay on the call.",
        link: "intakeCall",
        primary: true,
      },
    ],
  },
];

export const frame =
  "Each of these stands on its own, so pick the one that answers your question rather than working up through them. The Baseline places you across all four areas of physical capacity: body composition, aerobic fitness, strength and movement. Aerobic fitness is brought in from your watch or a lab result. We do not measure it. The two strength assessments read deeper into your strength, and going deeper is for a question the Baseline leaves open.";

export const notSureYet =
  "Not sure yet? Start with the Baseline, what you pay for it counts toward either strength assessment if you book within 30 days of your debrief.";

export const resultsLine =
  "Results reach you within 5 business days, for all three.";

// The coverage grid. One row per reading, one cell per offering.
// `none` marks a reading that is not taken, and carries `text`. A reading that
// is taken lists its `points`. `inst` is what it is measured with.
export type Cell = {
  text?: string;
  points?: string[];
  inst?: string;
  none?: boolean;
};

export type Row = {
  key: string;
  label: string;
  group?: string;
  sub?: boolean;
  cells: Record<OfferingKey, Cell>;
};

const NOT_MEASURED: Cell = { text: "Not measured", none: true };
const NOT_INCLUDED: Cell = { text: "Not included", none: true };

export const rows: Row[] = [
  {
    key: "bodycomp",
    label: "Body composition",
    cells: {
      baseline: {
        points: ["Body fat, visceral fat and resting burn", "Region by region"],
        inst: "DEXA scan",
      },
      targeted: {
        points: ["Body fat, visceral fat and resting burn", "Region by region"],
        inst: "DEXA scan",
      },
      deepDive: {
        points: ["Body fat, visceral fat and resting burn", "Region by region"],
        inst: "DEXA scan",
      },
    },
  },
  {
    key: "lean",
    label: "Lean mass",
    group: "Strength",
    sub: true,
    cells: {
      baseline: {
        points: ["From the scan", "How you compare to others"],
        inst: "DEXA scan",
      },
      targeted: {
        points: [
          "Analysed region by region",
          "Read alongside the force you produce",
        ],
        inst: "DEXA scan read with the force plate results",
      },
      deepDive: {
        points: [
          "Everything in the Targeted assessment",
          "Each limb's lean mass compared against its force",
        ],
        inst: "DEXA scan read with the force plate results",
      },
    },
  },
  {
    key: "peak",
    label: "Peak force",
    sub: true,
    cells: {
      baseline: {
        points: [
          "Grip, ranked for your age, sex and height",
          "Grip for your arm muscle",
        ],
        inst: "Hand dynamometer",
      },
      targeted: {
        points: [
          "Lower body, with how you compare to others",
          "Upper body, with no published group to compare it against",
          "Left against right, in each two-sided movement",
        ],
        inst: "VALD ForceDecks · handheld dynamometry",
      },
      deepDive: {
        points: [
          "Everything in the Targeted assessment",
          "Further measurements that read each limb on its own",
        ],
        inst: "VALD ForceDecks · handheld dynamometry",
      },
    },
  },
  {
    key: "power",
    label: "Power",
    sub: true,
    cells: {
      baseline: NOT_MEASURED,
      targeted: {
        points: ["How you compare to others"],
        inst: "VALD ForceDecks",
      },
      deepDive: {
        points: [
          "How you compare to others",
          "How you produce the jump",
          "Whether both legs contribute evenly to it",
          "Single-leg jump and landing",
          "A moving push-up",
        ],
        inst: "VALD ForceDecks",
      },
    },
  },
  {
    key: "load",
    label: "Force under load",
    sub: true,
    cells: {
      baseline: NOT_MEASURED,
      targeted: NOT_MEASURED,
      deepDive: {
        points: [
          "How fast a loaded bar moves when you lift it",
          "Whether each rep matches the last",
          "Whether your left and right sides share the work evenly",
          "Bar speed, the force through the plates and what the practitioner sees, combined into one read",
        ],
        inst: "VBT bar speed sensor · VALD ForceDecks · practitioner observation",
      },
    },
  },
  {
    key: "movement",
    label: "Movement",
    cells: {
      baseline: {
        points: ["Shoulders and hips"],
        inst: "Range of motion captured on video",
      },
      targeted: {
        points: [
          "Shoulders, hips, hamstrings and ankles",
          "Measured and reviewed by the practitioner",
          "Balance",
        ],
        inst: "Goniometer · VALD ForceDecks",
      },
      deepDive: {
        points: [
          "Shoulders, hips, hamstrings and ankles",
          "Further joints, chosen for your goal or your injury",
          "Balance",
        ],
        inst: "Goniometer · VALD ForceDecks",
      },
    },
  },
  {
    key: "roadmap",
    label: "Roadmap",
    cells: {
      baseline: {
        points: ["Where to focus", "A suggested next 90 days"],
      },
      targeted: {
        points: ["What to work on first", "In what order", "Who to do it with"],
      },
      deepDive: {
        points: [
          "What to work on, in what order, and who to do it with",
          "Staged across everything the assessment found",
          "Checked at the re-measure",
        ],
      },
    },
  },
  {
    key: "again",
    label: "Measured again",
    cells: {
      baseline: NOT_INCLUDED,
      targeted: NOT_INCLUDED,
      deepDive: {
        points: [
          "Included, 12 to 16 weeks later",
          "On the findings you worked on",
        ],
      },
    },
  },
];

export const bands = {
  compared: {
    label: "How you are compared",
    tag: "In all three",
    text: "Where a published group exists, each measure is ranked against people of your age and sex. Grip and lean mass are also ranked for your height. Range of motion and upper body force are not ranked.",
  },
  aerobic: {
    label: "Aerobic fitness",
    tag: "Brought in, not measured",
    text: "Basal Strength does not measure aerobic fitness. We take your VO2 max from what you already have, a watch estimate or a lab result, and mark it with its source wherever it is shown. It is ranked against people of your age and sex. If you have neither, we can point you to a lab and you pay the lab directly.",
  },
  run: {
    label: "How it is run",
    baseline: "The same measurements for everyone",
    tag: "In the Targeted assessment and the Deep Dive",
    lines: [
      {
        lead: "The session is designed for you.",
        text: "Which movements you do, and how far each one is taken, is settled before you arrive, from your injury restrictions, how much training you have behind you, your goals and the sport you play.",
      },
      {
        lead: "What the practitioner sees goes in the report.",
        text: "Someone with a physical therapy background runs the measurements with you, and their observations sit beside the numbers.",
      },
    ],
  },
};

export const notes: { k: string; v: string }[] = [
  {
    k: "Roadmap",
    v: "The order of work, not a training program. Your trainer or physical therapist builds the program from it. The Baseline names where to focus and suggests a next 90 days. It does not put the work in order or say who to do it with.",
  },
  {
    k: "Re-measure",
    v: "Included in the Deep Dive at 12 to 16 weeks, covering the findings your plan had you working on, to see whether they moved. It is not a full repeat.",
  },
  {
    k: "The scan",
    v: "A DEXA scan is part of all three, unless you already have one from the last 45 days, in which case we use yours. In the Baseline it sits inside the 45 minute visit. In the two strength assessments it is a 20 minute step of its own.",
  },
  {
    k: "Baseline credit",
    v: "What you pay for the Baseline counts toward either strength assessment, if you book it within 30 days of your Baseline debrief.",
  },
  {
    k: "Where",
    v: `${BASELINE_WHERE} ${ASSESSMENT_WHERE}`,
  },
  {
    k: "Recommending other services",
    v: RECOMMENDATIONS,
  },
  {
    k: "Results",
    v: "Within 5 business days, for all three.",
  },
];
