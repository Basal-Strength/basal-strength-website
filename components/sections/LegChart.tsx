// The founder's own legs, November 2025 to August 2026: leg lean mass from
// DEXA and peak force from a dynamometer, each as percent change from its own
// November number. The left leg (rebuilt ACL) is the large chart; the right
// leg is the small one beneath. Every position is computed from the readings
// below, so the lines, the shading, the crossing and the labels cannot
// disagree.

// Set through style, not the font-family attribute: an attribute cannot read
// a CSS variable, so the site's own faces would not load.
const DISPLAY = "var(--font-antonio), Antonio, Impact, sans-serif";
const SANS = "var(--font-inter-tight), system-ui, sans-serif";
const MONO = "var(--font-ibm-mono), ui-monospace, monospace";

const INK = "#0b0b10";
const WHITE = "#f4f4fb";
const VIOLET = "#8b85ff";
const GREY = "#a3a3b3";
const DIM = "#6f6f80";
const RULE = "#26262f";

type Reading = { day: number; pct: number };

// Days counted from November 1, 2025.
const DAY = {
  nov3: 2,
  nov20: 19,
  tear: 91, // January 31
  feb6: 97,
  surgery: 110, // February 19
  apr5: 155,
  may19: 199,
  midJune: 226,
  jul15: 256,
  aug19: 291,
  sep1: 304,
};

const left = {
  muscle: [
    { day: DAY.nov3, pct: 0 },
    { day: DAY.feb6, pct: -4.8 },
    { day: DAY.may19, pct: -13.7 },
    { day: DAY.aug19, pct: -7.7 },
  ],
  force: [
    { day: DAY.nov20, pct: 0 },
    { day: DAY.apr5, pct: -15.5 },
    { day: DAY.midJune, pct: -8.5 },
    { day: DAY.jul15, pct: -0.8 },
    { day: DAY.aug19, pct: 3.1 },
  ],
};

const right = {
  muscle: [
    { day: DAY.nov3, pct: 0 },
    { day: DAY.feb6, pct: -5.1 },
    { day: DAY.may19, pct: -5.9 },
    { day: DAY.aug19, pct: -3.0 },
  ],
  force: [
    { day: DAY.nov20, pct: 0 },
    { day: DAY.apr5, pct: 1.0 },
    { day: DAY.midJune, pct: 23.8 },
    { day: DAY.jul15, pct: 23.8 },
  ],
};

const MONTHS = [
  { label: "Nov", day: 0 },
  { label: "Jan", day: 61 },
  { label: "Mar", day: 120 },
  { label: "May", day: 181 },
  { label: "Jul", day: 242 },
  { label: "Sep", day: 304 },
];

function at(series: Reading[], day: number) {
  for (let i = 1; i < series.length; i += 1) {
    const a = series[i - 1];
    const b = series[i];
    if (day >= a.day && day <= b.day) {
      return a.pct + ((b.pct - a.pct) * (day - a.day)) / (b.day - a.day);
    }
  }
  return series[series.length - 1].pct;
}

// The last day force and muscle are level: the day force passes muscle.
function crossing(force: Reading[], muscle: Reading[]) {
  const last = Math.min(
    force[force.length - 1].day,
    muscle[muscle.length - 1].day,
  );
  const first = Math.max(force[0].day, muscle[0].day);
  let found = first;

  for (let day = first; day < last; day += 1) {
    const now = at(force, day) - at(muscle, day);
    const next = at(force, day + 1) - at(muscle, day + 1);
    if (now <= 0 && next > 0) found = day + now / (now - next);
  }
  return found;
}

function signed(pct: number) {
  // Halves round away from zero, so -15.5 reads 16, as the page says.
  const whole = Math.sign(pct) * Math.round(Math.abs(pct));
  return `${whole > 0 ? "+" : whole < 0 ? "−" : ""}${Math.abs(whole)}%`;
}

const points = (list: [number, number][]) =>
  list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

export function LegChart({ className = "" }: { className?: string }) {
  // The large chart: the left leg.
  const X0 = 100;
  const X1 = 660;
  const Y0 = 280; // 0%
  const PER = 8; // pixels for one percent
  const x = (day: number) => X0 + ((X1 - X0) * day) / DAY.sep1;
  const y = (pct: number) => Y0 - pct * PER;

  const cross = crossing(left.force, left.muscle);
  const end = DAY.aug19;
  const forceEnd = left.force[left.force.length - 1].pct;
  const muscleEnd = left.muscle[left.muscle.length - 1].pct;
  const gap = Math.round(forceEnd) - Math.round(muscleEnd);
  const low = left.force.reduce((a, b) => (b.pct < a.pct ? b : a));

  const above: [number, number][] = [
    [x(cross), y(at(left.force, cross))],
    ...left.force
      .filter((p) => p.day > cross)
      .map((p): [number, number] => [x(p.day), y(p.pct)]),
    ...left.muscle
      .filter((p) => p.day > cross)
      .reverse()
      .map((p): [number, number] => [x(p.day), y(p.pct)]),
  ];

  // The small chart: the right leg.
  const SX0 = 64;
  const SX1 = 344;
  const SY0 = 628;
  const SPER = 3.2;
  const sx = (day: number) => SX0 + ((SX1 - SX0) * day) / DAY.sep1;
  const sy = (pct: number) => SY0 - pct * SPER;
  const rightForceEnd = right.force[right.force.length - 1];
  const rightMuscleEnd = right.muscle[right.muscle.length - 1];

  const rightAbove: [number, number][] = [
    ...right.force.map((p): [number, number] => [sx(p.day), sy(p.pct)]),
    [sx(rightForceEnd.day), sy(at(right.muscle, rightForceEnd.day))],
    ...right.muscle
      .filter((p) => p.day < rightForceEnd.day && p.day > right.force[0].day)
      .reverse()
      .map((p): [number, number] => [sx(p.day), sy(p.pct)]),
    [sx(right.force[0].day), sy(at(right.muscle, right.force[0].day))],
  ];

  return (
    <svg
      viewBox="0 0 820 786"
      role="img"
      aria-label={`Left leg, rebuilt ACL: from November 2025 to August 2026 force went from zero to ${signed(
        low.pct,
      )} after surgery and back to ${signed(forceEnd)}, while leg lean mass ended at ${signed(
        muscleEnd,
      )}. Right leg: force ${signed(rightForceEnd.pct)}, leg lean mass ${signed(
        rightMuscleEnd.pct,
      )}.`}
      className={className}
    >
      <rect width="820" height="786" rx="6" fill={INK} />

      <g
        fontSize="37"
        fontWeight="700"
        style={{
          fontFamily: DISPLAY,
          textTransform: "uppercase",
          letterSpacing: "-0.01em",
        }}
      >
        <text x="44" y="62" fill={WHITE}>
          November 2025 to August 2026
        </text>
        <text x="44" y="104" fill={VIOLET}>
          Lean mass and force through an ACL tear
        </text>
      </g>

      <text
        x="44"
        y="134"
        style={{ fontFamily: SANS }}
        fontSize="15"
        fill={GREY}
      >
        Left leg (rebuilt ACL), % change from November 2025.
      </text>

      {/* Tear to surgery */}
      <rect
        x={x(DAY.tear)}
        y={y(10)}
        width={x(DAY.surgery) - x(DAY.tear)}
        height={y(-20) - y(10)}
        fill="#1c1c23"
      />
      <text
        x={(x(DAY.tear) + x(DAY.surgery)) / 2}
        y={y(10) - 10}
        textAnchor="middle"
        style={{ fontFamily: MONO }}
        fontSize="10.5"
        letterSpacing="0.08em"
        fill={GREY}
      >
        TEAR → SURGERY
      </text>

      {[10, 0, -10, -20].map((pct) => (
        <g key={pct}>
          <line
            x1={X0}
            y1={y(pct)}
            x2={X1}
            y2={y(pct)}
            stroke={pct === 0 ? "#55555f" : RULE}
            strokeWidth="1"
          />
          <text
            x={X0 - 12}
            y={y(pct) + 4}
            textAnchor="end"
            style={{ fontFamily: MONO }}
            fontSize="11"
            fill={DIM}
          >
            {pct === 0 ? "0" : signed(pct)}
          </text>
        </g>
      ))}

      {MONTHS.map((month) => (
        <text
          key={month.label}
          x={x(month.day)}
          y={y(-20) + 22}
          textAnchor="middle"
          style={{ fontFamily: MONO }}
          fontSize="11"
          fill={DIM}
        >
          {month.label}
        </text>
      ))}

      {/* How far force is above muscle */}
      <polygon points={points(above)} fill={VIOLET} opacity="0.2" />

      <polyline
        points={points(left.muscle.map((p) => [x(p.day), y(p.pct)]))}
        fill="none"
        stroke={WHITE}
        strokeWidth="3"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <polyline
        points={points(left.force.map((p) => [x(p.day), y(p.pct)]))}
        fill="none"
        stroke={VIOLET}
        strokeWidth="3"
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      {left.muscle.map((p) => (
        <circle
          key={p.day}
          cx={x(p.day)}
          cy={y(p.pct)}
          r={p.day === end ? 6 : 4.5}
          fill={WHITE}
        />
      ))}
      {left.force.map((p) => (
        <circle
          key={p.day}
          cx={x(p.day)}
          cy={y(p.pct)}
          r={p.day === end ? 6 : 4.5}
          fill={VIOLET}
        />
      ))}

      {/* The day force passes muscle */}
      <line
        x1={x(cross)}
        y1={y(at(left.force, cross)) - 4}
        x2={x(cross) - 22}
        y2={y(at(left.force, cross)) - 62}
        stroke="#7c7c8a"
        strokeWidth="1"
      />
      <text
        x={x(cross) - 26}
        y={y(at(left.force, cross)) - 70}
        textAnchor="middle"
        style={{ fontFamily: SANS }}
        fontSize="12.5"
        fill="#d6d6e4"
      >
        May: force passes lean mass
      </text>

      <text
        x={x(low.day)}
        y={y(low.pct) + 24}
        textAnchor="middle"
        style={{ fontFamily: SANS }}
        fontSize="12.5"
        fill={GREY}
      >
        Both drop after surgery
      </text>

      {/* Where each one ended */}
      <g style={{ fontFamily: SANS }} fontSize="15" fontWeight="700">
        <text x={x(end) + 14} y={y(forceEnd) - 4} fill={VIOLET}>
          Force {signed(forceEnd)}
        </text>
        <text x={x(end) + 14} y={y(muscleEnd) + 5} fill={WHITE}>
          Lean mass {signed(muscleEnd)}
        </text>
      </g>

      <path
        d={`M ${x(end) + 122} ${y(forceEnd) + 6} h 6 V ${y(muscleEnd) - 18} h -6`}
        fill="none"
        stroke={VIOLET}
        strokeWidth="1"
        opacity="0.7"
      />
      <g
        style={{ fontFamily: SANS }}
        fontSize="12.5"
        fontWeight="700"
        fill={VIOLET}
      >
        <text x={x(end) + 135} y={(y(forceEnd) + y(muscleEnd)) / 2 - 3}>
          {gap}-pt
        </text>
        <text x={x(end) + 135} y={(y(forceEnd) + y(muscleEnd)) / 2 + 13}>
          gap
        </text>
      </g>

      <line x1="44" y1="512" x2="776" y2="512" stroke={RULE} strokeWidth="1" />

      {/* The right leg */}
      <rect
        x={sx(DAY.tear)}
        y={sy(30)}
        width={sx(DAY.surgery) - sx(DAY.tear)}
        height={sy(-10) - sy(30)}
        fill="#1c1c23"
      />
      <line
        x1={SX0}
        y1={sy(0)}
        x2={SX1}
        y2={sy(0)}
        stroke="#55555f"
        strokeWidth="1"
      />
      <polygon points={points(rightAbove)} fill={VIOLET} opacity="0.2" />
      <polyline
        points={points(right.muscle.map((p) => [sx(p.day), sy(p.pct)]))}
        fill="none"
        stroke={WHITE}
        strokeWidth="2.25"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <polyline
        points={points(right.force.map((p) => [sx(p.day), sy(p.pct)]))}
        fill="none"
        stroke={VIOLET}
        strokeWidth="2.25"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <circle
        cx={sx(rightMuscleEnd.day)}
        cy={sy(rightMuscleEnd.pct)}
        r="4"
        fill={WHITE}
      />
      <circle
        cx={sx(rightForceEnd.day)}
        cy={sy(rightForceEnd.pct)}
        r="4"
        fill={VIOLET}
      />

      <g style={{ fontFamily: SANS }} fontSize="12.5" fontWeight="700">
        <text
          x={sx(rightForceEnd.day) + 9}
          y={sy(rightForceEnd.pct) - 5}
          fill={VIOLET}
        >
          {signed(rightForceEnd.pct)}
        </text>
        <text
          x={sx(rightMuscleEnd.day)}
          y={sy(rightMuscleEnd.pct) + 20}
          textAnchor="end"
          fill={WHITE}
        >
          {signed(rightMuscleEnd.pct)}
        </text>
      </g>
      <text
        x={SX0}
        y={sy(-10) + 4}
        style={{ fontFamily: MONO }}
        fontSize="10"
        letterSpacing="0.06em"
        fill={DIM}
      >
        NOV
      </text>

      <text
        x="392"
        y="578"

        fontSize="22"
        fontWeight="700"
        fill={WHITE}
        style={{
          fontFamily: DISPLAY,
          textTransform: "uppercase",
          letterSpacing: "0.01em",
        }}
      >
        Right leg
      </text>
      <g style={{ fontFamily: SANS }} fontSize="15" fill="#d6d6e4">
        <text x="392" y="608">
          Same pattern, but stronger. Lean mass stayed a little
        </text>
        <text x="392" y="630">
          below November the whole time, while force rose{" "}
          <tspan fontWeight="700" fill={VIOLET}>
            {Math.round(rightForceEnd.pct)}%
          </tspan>
          .
        </text>
      </g>

      <g style={{ fontFamily: MONO }} fontSize="11" fill={GREY}>
        <text x="44" y="704">
          Lean mass = each leg, DEXA (Nov 3, Feb 6, May 19, Aug 19). Force =
          peak force,
        </text>
        <text x="44" y="722">
          dynamometer (Nov 20, Apr 5, mid-June, Jul 15, Aug 19). Right leg force
          not
        </text>
        <text x="44" y="740">
          measured in August. Shaded area = how far force is above lean mass.
        </text>
        <text x="44" y="758">
          Tear Jan 31, surgery Feb 19.
        </text>
      </g>
    </svg>
  );
}
