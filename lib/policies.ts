// The wording of the two policies, decided once. The policies page and the
// page shown after a Baseline is booked both read it from here.

export type PolicyLine = { k: string; v: string };

// Ruled by Fayaz, 2026-12-15. The fee applies from the second late change or
// missed visit: $50 for the Baseline, $150 for the two strength assessments.
export const REBOOK_FEE = { baseline: "$50", assessments: "$150" } as const;

const early: PolicyLine = {
  k: "More than 24 hours before your visit",
  v: "Move it for free, or get a full refund.",
};

const weCancel: PolicyLine = {
  k: "If we cancel",
  v: "Pick a new time, or get a full refund.",
};

const late = (fee: string): PolicyLine => ({
  k: "24 hours or less, or you miss it",
  v: `The first time, we rebook you for free. The second time, rebooking costs ${fee}.`,
});

export const refundRule: PolicyLine[] = [
  early,
  late(
    `${REBOOK_FEE.baseline} for the Baseline and ${REBOOK_FEE.assessments} for the Targeted and Deep Dive assessments`,
  ),
  weCancel,
  { k: "After your visit", v: "No refund." },
];

export const baselineChangeRule: PolicyLine[] = [
  early,
  late(REBOOK_FEE.baseline),
  weCancel,
];

// For people browsing the site (Fayaz, 2026-12-15). What happens to a client's
// results is in the agreement each client signs, so it is not repeated here.
// Keep it true: see components/ui/VisitCounter for what is counted.
export const privacyNotice =
  "This site counts page views. The count uses no cookies and does not tell us who you are. We do not sell your details. When you sign up, the agreement you sign explains how we handle your results.";
