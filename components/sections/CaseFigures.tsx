// Small drawings for the client cases on the home page, in the style of the
// charts in the Strength Assessment report: a figure seen from behind, the
// limb that carries more shaded, and the two readings under it. Left is
// indigo, right is amber, and a smaller gap is drawn paler.

import type { ReactNode } from "react";
import { HoldCurve } from "@/components/sections/HoldCurve";

type Side = "left" | "right" | null;

const LEFT = "var(--bs-indigo-deep)";
const RIGHT = "var(--bs-warn)";
const OFF = "var(--bs-grey-400)";

// How strongly the leading limb is drawn, from the size of the gap.
function shade(gapPct: number): number {
  if (gapPct >= 15) return 1;
  if (gapPct >= 10) return 0.8;
  return 0.6;
}

function limb(side: "left" | "right", more: Side, gapPct: number) {
  if (more !== side) return { color: OFF, opacity: 0.55 };
  return { color: side === "left" ? LEFT : RIGHT, opacity: shade(gapPct) };
}

const BACK = "var(--bs-grey-200)";

// Standing on both legs, seen from behind.
function Legs({ more = null, gapPct = 0 }: { more?: Side; gapPct?: number }) {
  const left = limb("left", more, gapPct);
  const right = limb("right", more, gapPct);
  const leftLeg = "M66 90 L42 112 L50 136";
  const rightLeg = "M94 90 L118 112 L110 136";
  const leftFoot = 39;
  const rightFoot = 99;

  return (
    <svg
      viewBox="0 0 160 150"
      aria-hidden="true"
      className="mx-auto block h-auto w-full max-w-[124px]"
    >
      <line
        x1="4"
        y1="144"
        x2="156"
        y2="144"
        stroke="var(--bs-grey-200)"
        strokeWidth="1.5"
      />
      <path
        d="M57 44 L46 64 L50 84 M103 44 L114 64 L110 84"
        fill="none"
        stroke={OFF}
        strokeOpacity="0.55"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g style={left}>
        <path
          d={leftLeg}
          fill="none"
          stroke="currentColor"
          strokeWidth="13"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x={leftFoot}
          y="136"
          width="22"
          height="7"
          rx="3.5"
          fill="currentColor"
        />
      </g>
      <g style={right}>
        <path
          d={rightLeg}
          fill="none"
          stroke="currentColor"
          strokeWidth="13"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x={rightFoot}
          y="136"
          width="22"
          height="7"
          rx="3.5"
          fill="currentColor"
        />
      </g>
      <path
        d="M58 76 Q80 82 102 76 L104 94 Q92 98 80 92 Q68 98 56 94 Z"
        fill={BACK}
      />
      <path
        d="M54 40 Q80 33 106 40 Q102 60 98 78 Q80 84 62 78 Q58 60 54 40 Z"
        fill={BACK}
      />
      <circle
        cx="80"
        cy="22"
        r="11"
        fill="var(--bs-grey-400)"
        fillOpacity="0.5"
      />
    </svg>
  );
}

// Two bars, left and right, for a reading that is not a force.
function Bars({
  left,
  right,
  unit,
}: {
  left: number;
  right: number;
  unit: string;
}) {
  const top = Math.max(left, right);
  const rows = [
    { label: "L", value: left, color: "var(--bs-ink)" },
    { label: "R", value: right, color: "var(--bs-ink)" },
  ];

  return (
    <div className="mx-auto flex h-[116px] w-full max-w-[150px] flex-col justify-center gap-3">
      {rows.map((row) => (
        <div key={row.label} className="flex items-center gap-2">
          <span className="w-3 font-mono text-[10px] text-[var(--bs-grey-600)]">
            {row.label}
          </span>
          <span className="h-[10px] flex-1 bg-[var(--bs-grey-100)]">
            <span
              className="block h-full"
              style={{
                width: `${(row.value / top) * 100}%`,
                background: row.color,
                opacity: row.value === top ? 0.8 : 0.3,
              }}
            />
          </span>
          <span className="w-[42px] text-right font-mono text-[10px] tabular-nums text-[var(--bs-grey-800)]">
            {row.value} {unit}
          </span>
        </div>
      ))}
    </div>
  );
}

// The shoulder hold at three arm positions, drawn as a study: one figure
// from the torso up, seen from behind, both arms in all three positions.
// Each arm is drawn to the length of its reading, so the arm that held more
// reaches further; the lines behind are a scale in pounds of force, measured
// from each shoulder. On the lower side a dashed outline marks where the
// other arm reached. The arm that held more is orange, brighter for a bigger
// gap.
type Hold = {
  name: string;
  left: number;
  right: number;
  gapPct: number;
  lower: "left" | "right";
  // Degrees from straight up.
  angle: number;
};

const SERIF = "var(--font-gelasio), Gelasio, Georgia, serif";
const INK = "#2a2a33";
const GHOST = "#a2a2b0";
const ORANGE = "#f2853a";
const ORANGE_INK = "#b9541c";
const BRICK = "#a6402a";

// How bright the orange is: brighter for a bigger gap, close to bare for a level pair.
const glow = (gapPct: number) => 0.16 + (Math.min(gapPct, 18) / 18) * 0.74;

// The head from behind: hair down to the nape, the ears either side. Drawn
// about its own centre, 52 wide at size 1.
function BackOfHead({
  x,
  y,
  size = 1,
  ponytail = false,
}: {
  x: number;
  y: number;
  size?: number;
  // Hair pulled back to a tie and falling down the neck.
  ponytail?: boolean;
}) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${size})`}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <ellipse
        cx="-27"
        cy="7"
        rx="4.5"
        ry="8.5"
        fill="#ffffff"
        stroke={INK}
        strokeWidth={1.6 / size}
      />
      <ellipse
        cx="27"
        cy="7"
        rx="4.5"
        ry="8.5"
        fill="#ffffff"
        stroke={INK}
        strokeWidth={1.6 / size}
      />
      <ellipse
        cx="0"
        cy="0"
        rx="26"
        ry="35"
        fill="#ffffff"
        stroke={INK}
        strokeWidth={1.8 / size}
      />
      <path
        d="M-27 10 C-31 -20 -21 -37 0 -37 C21 -37 31 -20 27 10 C26 20 21 26 13 29 C7 25 -7 25 -13 29 C-21 26 -26 20 -27 10 Z"
        fill={INK}
        stroke={INK}
        strokeWidth={1.8 / size}
      />
      {ponytail && (
        <>
          <path
            d="M-9 6 C-15 34 -14 64 -5 88 C-2 94 3 94 5 88 C13 64 14 34 9 6 Z"
            fill={INK}
            stroke={INK}
            strokeWidth={1.8 / size}
          />
          <path
            d="M-4 16 C-8 40 -7 62 -2 84 M4 16 C8 40 7 62 2 84"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.35"
            strokeWidth={1.2 / size}
          />
          <ellipse
            cx="0"
            cy="8"
            rx="10"
            ry="4.5"
            fill={INK}
            stroke="#ffffff"
            strokeOpacity="0.6"
            strokeWidth={1.4 / size}
          />
        </>
      )}
      <path
        d={
          ponytail
            ? "M0 -34 C-1 -20 -1 -8 0 4 M-14 -30 C-10 -16 -5 -4 -1 4 M14 -30 C10 -16 5 -4 1 4 M-25 -8 C-17 -3 -8 2 -2 5 M25 -8 C17 -3 8 2 2 5"
            : "M0 -28 C-3 -10 -5 8 -7 23 M0 -28 C4 -10 6 8 8 23 M-8 -25 C-15 -10 -19 4 -20 17 M8 -25 C15 -10 19 4 20 17"
        }
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.35"
        strokeWidth={1.2 / size}
      />
    </g>
  );
}

// Shoulder at the origin, fingertip at ARM_TIP straight up.
const ARM =
  "M-16 6 C-20 -30 -17 -70 -13 -112 C-15 -140 -12 -175 -8 -205 C-11 -215 -11 -232 -6 -246 C-3 -254 4 -254 6 -246 C10 -232 9 -216 7 -205 C12 -175 16 -140 13 -112 C19 -70 22 -30 16 6 Z";
const ARM_TIP = 254;
// The rounded top of the shoulder, turning the same way as the arm so the two fill as one shape.
const SHOULDER = "M-20 0 A20 20 0 1 1 20 0 A20 20 0 1 1 -20 0 Z";

function ShoulderStudy({ holds }: { holds: Hold[] }) {
  const cx = 540;
  const cy = 520;
  // Half the shoulder width: each arm turns about its own shoulder joint.
  const shoulder = 66;
  // Arm length for a reading, from zero: twice the force, twice the arm.
  const reach = (force: number) => 14 * force;
  const along = (side: 1 | -1, angle: number, r: number): [number, number] => {
    const t = (angle * Math.PI) / 180;
    return [cx + side * (shoulder + r * Math.sin(t)), cy - r * Math.cos(t)];
  };
  // The same distance from either shoulder, in every direction.
  const scaleLine = (r: number) =>
    `M${cx - shoulder - r} ${cy} A${r} ${r} 0 0 1 ${cx - shoulder} ${cy - r} H${cx + shoulder} A${r} ${r} 0 0 1 ${cx + shoulder + r} ${cy}`;
  const hatch = [
    ...[-30, -40, -50, -60, -70, -80, -90].map((y) => `M3 ${y} L14 ${y - 8}`),
    ...[-128, -138, -148, -158, -168, -178, -188].map(
      (y) => `M2 ${y} L11 ${y - 7}`,
    ),
  ].join(" ");
  const label = holds
    .map(
      (hold) =>
        `${hold.name}: left ${hold.left}, right ${hold.right} pounds of force`,
    )
    .join("; ");
  // Drawn widest first, so the overhead arms sit on top.
  const drawn = [...holds].reverse();
  const stretch = (force: number) => reach(force) / ARM_TIP;
  const joint = (side: 1 | -1, angle: number) =>
    `translate(${cx + side * shoulder} ${cy}) rotate(${side * angle}) scale(${side} 1)`;
  // One outline for the whole limb: the arm at the length of its reading,
  // joined to a shoulder that stays the same size whatever the reading.
  const limb = (force: number) =>
    `${ARM.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => `${x} ${(Number(y) * stretch(force)).toFixed(1)}`)} ${SHOULDER}`;

  return (
    <svg
      viewBox="0 170 1080 462"
      role="img"
      aria-label={`Shoulder hold at three arm positions, each arm drawn to the length of its reading. ${label}`}
      className="block h-auto w-[760px] max-w-none"
    >
      <defs>
        <clipPath id="cf-arm">
          <path d={ARM} />
        </clipPath>
      </defs>

      <g fill="none" stroke="#c9c9d3" strokeLinecap="round">
        <path d={scaleLine(reach(20))} strokeWidth="1.3" />
        <path d={scaleLine(reach(15))} strokeWidth="1.3" />
        <path
          d={scaleLine(reach(10))}
          strokeWidth="1.2"
          strokeDasharray="2 7"
        />
      </g>
      {[10, 15, 20].map((tick) => {
        const [x, y] = along(1, 73, reach(tick));
        return (
          <text
            key={tick}
            x={x - 8}
            y={y}
            textAnchor="end"
            fontSize="15"
            fontStyle="italic"
            fontFamily={SERIF}
            fill="#6e6e7a"
          >
            {tick} lbf
          </text>
        );
      })}

      {/* The back, under the arms: each arm's shoulder sits over its corner. */}
      <g strokeLinejoin="round" strokeLinecap="round">
        <path
          d="M527 470 C526 490 500 496 476 503 L461 532 C463 562 471 600 477 632 L603 632 C609 600 617 562 619 532 L604 503 C580 496 554 490 553 470 Z"
          fill="#ffffff"
        />
        <g fill="none" stroke={INK} strokeWidth="1.8">
          <path d="M527 470 C526 490 500 496 476 503" />
          <path d="M553 470 C554 490 580 496 604 503" />
          <path d="M461 532 C463 562 471 600 477 632" />
          <path d="M619 532 C617 562 609 600 603 632" />
        </g>
        <g fill="none" stroke={INK} strokeWidth="1.1" strokeOpacity="0.5">
          <path d="M540 500 V632" />
          <path d="M502 546 C514 558 520 580 516 604 M578 546 C566 558 560 580 564 604" />
        </g>
      </g>

      {/* The arm that held less, drawn faint, and behind it how far the other arm reached. */}
      {drawn.map((hold) => {
        const side = hold.lower === "left" ? -1 : 1;
        const lowValue = hold.lower === "left" ? hold.left : hold.right;
        const highValue = hold.lower === "left" ? hold.right : hold.left;
        return (
          <g key={`ghost-${hold.name}`} transform={joint(side, hold.angle)}>
            {hold.gapPct >= 5 && (
              <g transform={`scale(1 ${stretch(highValue)})`}>
                {/* Only the part past the shorter arm's fingertip. */}
                <clipPath id={`cf-past-${hold.angle}`}>
                  <rect
                    x="-40"
                    y={-ARM_TIP - 10}
                    width="80"
                    height={ARM_TIP * (1 - lowValue / highValue) + 14}
                  />
                </clipPath>
                <path
                  d={ARM}
                  clipPath={`url(#cf-past-${hold.angle})`}
                  fill="none"
                  stroke={ORANGE_INK}
                  strokeOpacity="0.7"
                  strokeWidth="1.4"
                  strokeDasharray="3 5"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </g>
            )}
            {/* Outline first, fill over it: only the outer edge of the joined shape shows. */}
            <path
              d={limb(lowValue)}
              fill="none"
              stroke={GHOST}
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <path d={limb(lowValue)} fill="#fafafc" />
            <path
              d="M7 -208 C14 -214 15 -224 9 -229"
              transform={`scale(1 ${stretch(lowValue)})`}
              fill="none"
              stroke={GHOST}
              strokeWidth="1.3"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </g>
        );
      })}

      {/* The arm that held more. */}
      {drawn.map((hold) => {
        const side = hold.lower === "left" ? 1 : -1;
        const highValue = hold.lower === "left" ? hold.right : hold.left;
        const level = glow(hold.gapPct);
        const line = 0.45 + level * 0.55;
        return (
          <g key={`arm-${hold.name}`} transform={joint(side, hold.angle)}>
            <path
              d={limb(highValue)}
              fill="none"
              stroke="#ffffff"
              strokeWidth="4.4"
              strokeLinejoin="round"
            />
            <path
              d={limb(highValue)}
              fill="none"
              stroke={ORANGE_INK}
              strokeOpacity={line}
              strokeWidth="4.4"
              strokeLinejoin="round"
            />
            <path d={limb(highValue)} fill="#ffffff" />
            <path d={limb(highValue)} fill={ORANGE} fillOpacity={level} />
            <g transform={`scale(1 ${stretch(highValue)})`}>
              <path
                d={hatch}
                clipPath="url(#cf-arm)"
                fill="none"
                stroke={ORANGE_INK}
                strokeOpacity={0.25 + level * 0.5}
                strokeWidth="1.1"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d="M7 -208 C14 -214 15 -224 9 -229"
                fill="none"
                stroke={ORANGE_INK}
                strokeOpacity={line}
                strokeWidth="1.6"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </g>
          </g>
        );
      })}

      <BackOfHead x={cx} y={440} ponytail />

      {holds.map((hold) => {
        const strong: 1 | -1 = hold.lower === "left" ? 1 : -1;
        const weak: 1 | -1 = strong === 1 ? -1 : 1;
        const strongValue = hold.lower === "left" ? hold.right : hold.left;
        const weakValue = hold.lower === "left" ? hold.left : hold.right;
        const even = hold.gapPct < 5;
        // Labels sit just past the fingertip of the longer outline on each side.
        const tipStrong = along(strong, hold.angle, reach(strongValue));
        const tipWeak = along(
          weak,
          hold.angle,
          reach(even ? weakValue : strongValue),
        );
        const out = hold.angle > 80 ? 18 : 16;
        const lift = hold.angle > 80 ? -6 : -12;
        const strongLetter = strong === 1 ? "R" : "L";
        const weakLetter = weak === 1 ? "R" : "L";

        return (
          <g key={hold.name} fontFamily={SERIF}>
            <text
              x={tipStrong[0] + strong * out}
              y={tipStrong[1] + lift}
              textAnchor={strong === 1 ? "start" : "end"}
              fontSize="27"
              fill={ORANGE_INK}
            >
              {strongLetter} {strongValue} lbf
            </text>
            <text
              x={tipStrong[0] + strong * out}
              y={tipStrong[1] + lift + 26}
              textAnchor={strong === 1 ? "start" : "end"}
              fontSize="15"
              letterSpacing="0.14em"
              fill={INK}
            >
              {hold.name.toUpperCase()}
            </text>

            <text
              x={tipWeak[0] + weak * out}
              y={tipWeak[1] + lift}
              textAnchor={weak === 1 ? "start" : "end"}
              fontSize="27"
              fill="#6e6e7a"
            >
              {weakLetter} {weakValue} lbf
            </text>
            <text
              x={tipWeak[0] + weak * out}
              y={tipWeak[1] + lift + 26}
              textAnchor={weak === 1 ? "start" : "end"}
              fontSize="21"
              fontStyle="italic"
              fill={even ? INK : BRICK}
            >
              {even ? "level" : `${Math.round(hold.gapPct)}% lower`}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// The jump finding, drawn as a jointed figure seen from behind: off one leg
// at a time, then off both feet. The leg that pushed harder is coloured,
// blue for the left and orange for the right, brighter for a bigger gap; in
// the two-foot jump the other leg is faint.
type Pt = [number, number];
type Pose = {
  arms: { left: [Pt, Pt, Pt]; right: [Pt, Pt, Pt] };
  legs: { left: [Pt, Pt, Pt, Pt]; right: [Pt, Pt, Pt, Pt] };
};
type Tone = "plain" | "more" | "less";
// The leg that pushed harder takes its side's colour: blue for the left, orange for the right.
const HUE = {
  left: { fill: "#7b7bff", ink: "#4f4fcc", hatch: "cf-jump-hatch-left" },
  right: { fill: ORANGE, ink: ORANGE_INK, hatch: "cf-jump-hatch-right" },
};
type LegSide = keyof typeof HUE;
// The brightness a 5 percent gap gets; below it a lead is only tinted.
const SLIGHT = glow(5);

// Origin at the hips, y down. Shoulder, elbow, wrist; hip, knee, ankle, toe.
const HOP_OFF_LEFT: Pose = {
  arms: {
    left: [
      [-37, -139],
      [-50, -95],
      [-54, -54],
    ],
    right: [
      [37, -139],
      [61, -128],
      [57, -176],
    ],
  },
  legs: {
    left: [
      [-18, -38],
      [-19, 32],
      [-18, 98],
      [-17, 118],
    ],
    right: [
      [18, -38],
      [36, 8],
      [30, 54],
      [28, 72],
    ],
  },
};
const JUMP_BOTH: Pose = {
  arms: {
    left: [
      [-37, -139],
      [-52, -182],
      [-50, -224],
    ],
    right: [
      [37, -139],
      [52, -182],
      [50, -224],
    ],
  },
  legs: {
    left: [
      [-18, -38],
      [-18, 32],
      [-17, 98],
      [-16, 118],
    ],
    right: [
      [18, -38],
      [18, 32],
      [17, 98],
      [16, 118],
    ],
  },
};
// Standing on the left leg with its knee moved in toward the middle, the
// right leg lifted, arms out for balance.
const STAND_ON_LEFT: Pose = {
  arms: {
    left: [
      [-37, -139],
      [-56, -100],
      [-72, -66],
    ],
    right: [
      [37, -139],
      [56, -100],
      [72, -66],
    ],
  },
  legs: {
    left: [
      [-18, -38],
      [-4, 32],
      [-15, 98],
      [-30, 105],
    ],
    right: [
      [18, -38],
      [38, 10],
      [34, 56],
      [32, 74],
    ],
  },
};
// Where that standing knee would be, over its toes.
const KNEE_OVER_TOES: Pt = [-20, 32];
const flip = (points: Pt[]) => points.map(([x, y]) => [-x, y] as Pt);
const mirror = (pose: Pose): Pose => ({
  arms: {
    left: flip(pose.arms.right) as [Pt, Pt, Pt],
    right: flip(pose.arms.left) as [Pt, Pt, Pt],
  },
  legs: {
    left: flip(pose.legs.right) as [Pt, Pt, Pt, Pt],
    right: flip(pose.legs.left) as [Pt, Pt, Pt, Pt],
  },
});

// One piece of a limb: a rounded bar from a to b, wa and wb its half widths.
function bar(a: Pt, b: Pt, wa: number, wb: number): string {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const length = Math.hypot(dx, dy) || 1;
  const nx = -dy / length;
  const ny = dx / length;
  const at = (p: Pt, w: number, s: 1 | -1) =>
    `${(p[0] + s * nx * w).toFixed(1)} ${(p[1] + s * ny * w).toFixed(1)}`;
  return `M${at(a, wa, 1)} L${at(b, wb, 1)} A${wb} ${wb} 0 0 0 ${at(b, wb, -1)} L${at(a, wa, -1)} A${wa} ${wa} 0 0 0 ${at(a, wa, 1)} Z`;
}

function Piece({
  d,
  tone,
  level,
  side = "right",
}: {
  d: string;
  tone: Tone;
  level: number;
  side?: LegSide;
}) {
  // A lead inside 5 percent is a faint tint under the ordinary outline.
  if (tone === "more" && level < SLIGHT) {
    const hue = HUE[side];
    return (
      <>
        <path d={d} fill="#ffffff" />
        <path d={d} fill={hue.fill} fillOpacity="0.1" />
        <path d={d} fill={`url(#${hue.hatch})`} fillOpacity="0.14" />
        <path
          d={d}
          fill="none"
          stroke={INK}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </>
    );
  }
  if (tone === "more") {
    const hue = HUE[side];
    return (
      <>
        <path d={d} fill="#ffffff" />
        <path d={d} fill={hue.fill} fillOpacity={level} />
        <path
          d={d}
          fill={`url(#${hue.hatch})`}
          fillOpacity={0.3 + level * 0.6}
        />
        <path
          d={d}
          fill="none"
          stroke={hue.ink}
          strokeOpacity={0.5 + level * 0.5}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
      </>
    );
  }
  return (
    <path
      d={d}
      fill={tone === "less" ? "#fafafc" : "#ffffff"}
      stroke={tone === "less" ? GHOST : INK}
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
  );
}

function Ball({
  at,
  r,
  tone,
  level,
  side = "right",
}: {
  at: Pt;
  r: number;
  tone: Tone;
  level: number;
  side?: LegSide;
}) {
  const marked = tone === "more" && level >= SLIGHT;
  const stroke = marked ? HUE[side].ink : tone === "less" ? GHOST : INK;
  return (
    <circle
      cx={at[0]}
      cy={at[1]}
      r={r}
      fill="#ffffff"
      stroke={stroke}
      strokeOpacity={marked ? 0.5 + level * 0.5 : 1}
      strokeWidth={marked ? 1.9 : 1.5}
    />
  );
}

function Mannequin({
  pose,
  x,
  y,
  legs = { left: "plain", right: "plain" },
  gapPct = 0,
}: {
  pose: Pose;
  x: number;
  y: number;
  legs?: { left: Tone; right: Tone };
  gapPct?: number;
}) {
  const level = glow(gapPct);
  const leg = (side: "left" | "right") => {
    const [hip, knee, ankle, toe] = pose.legs[side];
    const tone = legs[side];
    return (
      <g key={side}>
        <Piece
          d={bar(hip, knee, 14, 10)}
          tone={tone}
          level={level}
          side={side}
        />
        <Piece
          d={bar(knee, ankle, 9.5, 6)}
          tone={tone}
          level={level}
          side={side}
        />
        <Piece
          d={bar(ankle, toe, 5.4, 3)}
          tone={tone}
          level={level}
          side={side}
        />
        <Ball at={knee} r={10} tone={tone} level={level} side={side} />
        <Ball at={ankle} r={5.8} tone={tone} level={level} side={side} />
      </g>
    );
  };
  const arm = (side: "left" | "right") => {
    const [shoulder, elbow, wrist] = pose.arms[side];
    const dx = wrist[0] - elbow[0];
    const dy = wrist[1] - elbow[1];
    const length = Math.hypot(dx, dy) || 1;
    const hand: Pt = [
      wrist[0] + (dx / length) * 12,
      wrist[1] + (dy / length) * 12,
    ];
    return (
      <g key={side}>
        <Piece d={bar(shoulder, elbow, 8, 6.2)} tone="plain" level={0} />
        <Piece d={bar(elbow, wrist, 6.2, 4.4)} tone="plain" level={0} />
        <Piece d={bar(wrist, hand, 5, 4)} tone="plain" level={0} />
        <Ball at={shoulder} r={6.6} tone="plain" level={0} />
        <Ball at={elbow} r={6.6} tone="plain" level={0} />
        <Ball at={wrist} r={4.4} tone="plain" level={0} />
      </g>
    );
  };
  // The straighter leg goes on top, so a lifted knee sits behind it.
  const order: ("left" | "right")[] =
    pose.legs.left[1][1] >= pose.legs.right[1][1]
      ? ["right", "left"]
      : ["left", "right"];

  return (
    <g transform={`translate(${x} ${y})`}>
      {order.map(leg)}
      <g
        stroke={INK}
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path
          d="M-28 -62 Q0 -56 28 -62 L32 -38 Q0 -28 -32 -38 Z"
          fill="#ffffff"
        />
        <rect x="-6" y="-160" width="12" height="14" fill="#ffffff" />
        <path
          d="M-35 -140 Q-35 -148 -26 -148 L26 -148 Q35 -148 35 -140 L28 -64 Q0 -58 -28 -64 Z"
          fill="#ffffff"
        />
        <path
          d="M0 -140 V-70 M-15 -120 Q0 -112 15 -120"
          fill="none"
          strokeWidth="1"
          strokeOpacity="0.4"
        />
      </g>
      {arm("left")}
      {arm("right")}
      <BackOfHead x={0} y={-176} size={0.6} />
    </g>
  );
}

// The floor, and a dotted line down from each foot that pushed off.
function Floor({ width, y, drops }: { width: number; y: number; drops: Pt[] }) {
  const ticks = [];
  for (let x = 26; x < width - 14; x += 9) ticks.push(`M${x} ${y} l-6 8`);
  return (
    <g fill="none" strokeLinecap="round">
      {drops.map(([x, from]) => (
        <line
          key={x}
          x1={x}
          y1={from}
          x2={x}
          y2={y - 3}
          stroke={GHOST}
          strokeWidth="1.3"
          strokeDasharray="1 5"
        />
      ))}
      <path d={ticks.join(" ")} stroke="#c9c9d3" strokeWidth="1" />
      <line
        x1="14"
        y1={y}
        x2={width - 14}
        y2={y}
        stroke={GHOST}
        strokeWidth="1.4"
      />
    </g>
  );
}

const JUMP_MONO = "var(--bs-font-mono)";
const JUMP_SANS = "var(--bs-font-sans)";

function JumpDefs() {
  return (
    <defs>
      {(["left", "right"] as const).map((side) => (
        <pattern
          key={side}
          id={HUE[side].hatch}
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-38)"
        >
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="6"
            stroke={HUE[side].ink}
            strokeWidth="1.1"
          />
        </pattern>
      ))}
    </defs>
  );
}

// Two figures, one working off each leg, with that leg's reading under it.
// `grounded` stands them on the floor; otherwise they are in the air.
function OneLegPair({
  left,
  right,
  pose,
  grounded = false,
  kneesIn = false,
  label,
}: {
  left: number;
  right: number;
  // The pose working off the left leg; the right is its mirror.
  pose: Pose;
  grounded?: boolean;
  // Mark each standing knee as moved inward: a dashed outline where the leg
  // would be with the knee over the toes, and an arrow the way the knee went.
  kneesIn?: boolean;
  label: string;
}) {
  const gapPct = (Math.abs(left - right) / Math.max(left, right)) * 100;
  const more = left === right ? null : left > right ? "left" : "right";
  const tone = (side: "left" | "right"): Tone =>
    more === side ? "more" : "plain";
  const sides: {
    side: "left" | "right";
    x: number;
    value: number;
    pose: Pose;
  }[] = [
    { side: "left", x: 120, value: left, pose },
    { side: "right", x: 340, value: right, pose: mirror(pose) },
  ];
  const floor = grounded ? 340 : 402;
  const stand = grounded ? 232 : 240;
  return (
    <svg
      viewBox={`0 0 460 ${floor + 56}`}
      role="img"
      aria-label={`${label}: left ${left}, right ${right} pounds of force`}
      className="block h-auto w-[330px] max-w-full"
    >
      <JumpDefs />
      <Floor
        width={460}
        y={floor}
        drops={sides.map(({ side, x }) =>
          grounded
            ? ([x, 18] as Pt)
            : ([x + (side === "left" ? -17 : 17), 366] as Pt),
        )}
      />
      {sides.map(({ side, x, value, pose: own }) => {
        const out = side === "left" ? 1 : -1;
        const [hip, knee, ankle] = own.legs[side];
        const over: Pt = [KNEE_OVER_TOES[0] * out, KNEE_OVER_TOES[1]];
        return (
          <g key={side}>
            {kneesIn && (
              <g
                transform={`translate(${x} ${stand})`}
                fill="none"
                stroke={BRICK}
                strokeOpacity="0.75"
                strokeWidth="1.2"
                strokeDasharray="3 4"
                strokeLinecap="round"
              >
                <path
                  d={`${bar(hip, over, 14, 10)} ${bar(over, ankle, 9.5, 6)}`}
                />
                <circle cx={over[0]} cy={over[1]} r="10" />
              </g>
            )}
            <Mannequin
              pose={own}
              x={x}
              y={stand}
              legs={{
                left: side === "left" ? tone("left") : "plain",
                right: side === "right" ? tone("right") : "plain",
              }}
              gapPct={gapPct}
            />
            {kneesIn && (
              <path
                d={`M${x + knee[0] - out * 62} ${stand + knee[1]} H${x + knee[0] - out * 15} m${-out * 8} -5 l${out * 8} 5 l${-out * 8} 5`}
                fill="none"
                stroke={BRICK}
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
            <text
              x={x}
              y={floor + 28}
              textAnchor="middle"
              fontFamily={JUMP_MONO}
              fontSize="13.5"
              letterSpacing="0.12em"
              fill="#6e6e7a"
            >
              {side === "left" ? "LEFT LEG" : "RIGHT LEG"}
            </text>
            <text
              x={x}
              y={floor + 50}
              textAnchor="middle"
              fontFamily={JUMP_SANS}
              fontSize="19"
              fontWeight="600"
              fill={INK}
            >
              {value} lbf
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function JumpBothFeet({
  lower,
  gapPct,
}: {
  lower: "left" | "right";
  gapPct: number;
}) {
  const more = lower === "left" ? "right" : "left";
  return (
    <svg
      viewBox="0 0 240 458"
      role="img"
      aria-label={`Jumping from both feet: the ${lower} leg pushed about ${Math.round(gapPct)} percent less`}
      className="block h-auto w-[172px] max-w-full"
    >
      <JumpDefs />
      <Floor
        width={240}
        y={402}
        drops={[
          [104, 366],
          [136, 366],
        ]}
      />
      <Mannequin
        pose={JUMP_BOTH}
        x={120}
        y={240}
        legs={{
          left: more === "left" ? "more" : "less",
          right: more === "right" ? "more" : "less",
        }}
        gapPct={gapPct}
      />
      <text
        x={102}
        y={432}
        textAnchor="middle"
        fontFamily={JUMP_MONO}
        fontSize="15"
        fontWeight="600"
        fill={more === "left" ? HUE.left.ink : "#6e6e7a"}
      >
        L
      </text>
      <text
        x={138}
        y={432}
        textAnchor="middle"
        fontFamily={JUMP_MONO}
        fontSize="15"
        fontWeight="600"
        fill={more === "right" ? ORANGE_INK : "#6e6e7a"}
      >
        R
      </text>
    </svg>
  );
}

// The single-arm push: seated, a handle pushed straight forward against a
// strap anchored behind, one arm at a time. The two arms are drawn one above
// the other, both pushing the same way, and each arm's force is an arrow on
// one shared scale, so the shorter arrow is the gap. Left is blue, right is
// orange.
function SeatedPusher({
  side,
  x,
  y,
  scale,
}: {
  side: LegSide;
  x: number;
  y: number;
  scale: number;
}) {
  const shoulder: Pt = [3, -88];
  const elbow: Pt = [48, -84];
  const wrist: Pt = [92, -91];
  const hand: Pt = [102, -92];
  const restElbow: Pt = [2, -40];
  const restWrist: Pt = [36, -18];
  const restHand: Pt = [47, -14];
  // The arm that pushed less is drawn paler.
  const level = side === "right" ? glow(14.2) : 0.42;
  const pushing = (
    <g>
      <Piece
        d={bar(shoulder, elbow, 8, 6.2)}
        tone="more"
        level={level}
        side={side}
      />
      <Piece
        d={bar(elbow, wrist, 6.2, 4.4)}
        tone="more"
        level={level}
        side={side}
      />
      <Piece
        d={bar(wrist, hand, 5, 4.2)}
        tone="more"
        level={level}
        side={side}
      />
      <Ball at={shoulder} r={6.6} tone="more" level={level} side={side} />
      <Ball at={elbow} r={6.6} tone="more" level={level} side={side} />
      <Ball at={wrist} r={4.4} tone="more" level={level} side={side} />
    </g>
  );
  const resting = (
    <g>
      <Piece d={bar(shoulder, restElbow, 8, 6.2)} tone="plain" level={0} />
      <Piece d={bar(restElbow, restWrist, 6.2, 4.4)} tone="plain" level={0} />
      <Piece d={bar(restWrist, restHand, 5, 4.2)} tone="plain" level={0} />
      <Ball at={shoulder} r={6.6} tone="plain" level={0} />
      <Ball at={restElbow} r={6.6} tone="plain" level={0} />
      <Ball at={restWrist} r={4.4} tone="plain" level={0} />
    </g>
  );
  const knee: Pt = [66, 2];
  const ankle: Pt = [68, 62];

  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale})`}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {/* The anchor post, the gauge and the strap out to the handle. */}
      <rect
        x="-79"
        y="-108"
        width="7"
        height="186"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="1.3"
      />
      <line
        x1="-66"
        y1="-92"
        x2="106"
        y2="-92"
        stroke={INK}
        strokeWidth="1.2"
      />
      <circle
        cx="-75.5"
        cy="-92"
        r="5.5"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="1.3"
      />
      <rect
        x="-64"
        y="-98"
        width="22"
        height="12"
        rx="3"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="1.3"
      />
      {/* The chair. */}
      <path
        d="M-24 19 V78 M44 19 V78"
        fill="none"
        stroke={INK}
        strokeWidth="1.4"
      />
      <path
        d={bar([-30, 14], [-36, -72], 2.4, 2.4)}
        fill="#ffffff"
        stroke={INK}
        strokeWidth="1.3"
      />
      <rect
        x="-32"
        y="13"
        width="84"
        height="6.5"
        rx="2"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="1.4"
      />
      {/* With the left arm pushing, it is the far arm: it comes out from behind the body. */}
      {side === "left" && pushing}
      <Piece d={bar([0, 0], knee, 13, 10)} tone="plain" level={0} />
      <Piece d={bar(knee, ankle, 9.5, 6)} tone="plain" level={0} />
      <Piece d={bar([68, 67], [89, 72], 5.4, 3.8)} tone="plain" level={0} />
      <Ball at={knee} r={10} tone="plain" level={0} />
      <Ball at={ankle} r={5.8} tone="plain" level={0} />
      <rect
        x="-2"
        y="-112"
        width="11"
        height="16"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="1.5"
      />
      <path
        d="M-16 8 L-18 -84 Q-18 -100 -2 -100 L8 -100 Q22 -100 21 -84 L17 8 Q0 14 -16 8 Z"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="1.5"
      />
      {/* The head in profile, facing the way the arm pushes: hair over the top and back. */}
      <ellipse
        cx="5"
        cy="-133"
        rx="17"
        ry="21"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="1.5"
      />
      <path
        d="M-10 -124 C-15 -146 -4 -156 8 -154 C18 -153 23 -146 22 -139 C14 -146 4 -146 0 -138 C-2 -132 -2 -126 -6 -122 Z"
        fill={INK}
        stroke={INK}
        strokeWidth="1.5"
      />
      {side === "left" ? resting : pushing}
      {/* The handle. */}
      <rect
        x="103"
        y="-113"
        width="6.5"
        height="42"
        rx="3.2"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="1.6"
      />
    </g>
  );
}

// The wide layout, and a narrow one for a phone with the same parts drawn
// larger against a shorter scale.
const PUSH_WIDE = {
  width: 760,
  scale: 0.85,
  figureX: 150,
  perLbf: 4.2,
  rows: [150, 372],
  labelX: 20,
  value: 20,
  label: 13.5,
  small: 12.5,
  note: 14.5,
  shaft: 5.5,
  head: 16,
};
const PUSH_NARROW = {
  width: 400,
  scale: 0.6,
  figureX: 92,
  perLbf: 2.05,
  rows: [112, 284],
  labelX: 6,
  value: 17,
  label: 11,
  small: 10.5,
  note: 12.5,
  shaft: 4.5,
  head: 13,
};

function PushStudy({
  left,
  right,
  narrow = false,
}: {
  left: number;
  right: number;
  narrow?: boolean;
}) {
  const L = narrow ? PUSH_NARROW : PUSH_WIDE;
  const { scale, figureX } = L;
  const rows: { side: LegSide; value: number; y: number }[] = [
    { side: "left", value: left, y: L.rows[0] },
    { side: "right", value: right, y: L.rows[1] },
  ];
  // The arrows start just past the handle.
  const start = figureX + 121 * scale;
  const at = (force: number) => start + L.perLbf * force;
  const higher = Math.max(left, right);
  const gapPct = ((higher - Math.min(left, right)) / higher) * 100;
  const armY = (y: number) => y - 92 * scale;
  const floorY = (y: number) => y + 78 * scale;
  const ticks = [0, 25, 50, 75, 100];
  const axisY = floorY(rows[1].y) + 24;

  return (
    <svg
      viewBox={`0 0 ${L.width} ${axisY + 30}`}
      role="img"
      aria-label={`Single-arm push, seated: left ${left}, right ${right} pounds of force`}
      className={
        narrow
          ? "block h-auto w-full sm:hidden"
          : "block h-auto w-[720px] max-w-full max-sm:hidden"
      }
    >
      <JumpDefs />
      {/* One scale for both arms. */}
      <g fontFamily={JUMP_MONO} fontSize={L.small} fill="#6e6e7a">
        {ticks.map((tick) => (
          <g key={tick}>
            <line
              x1={at(tick)}
              y1={armY(rows[0].y) - 34 * scale}
              x2={at(tick)}
              y2={axisY}
              stroke="#e4e4ec"
              strokeWidth="1"
            />
            <text
              x={at(tick)}
              y={axisY + 18}
              textAnchor={tick === 100 ? "end" : "middle"}
              dx={tick === 100 ? 12 : 0}
            >
              {tick === 100 ? "100 lbf" : tick}
            </text>
          </g>
        ))}
        <line
          x1={at(0)}
          y1={axisY}
          x2={at(100)}
          y2={axisY}
          stroke={GHOST}
          strokeWidth="1.2"
        />
      </g>
      {/* Where the stronger arm reached, carried up to the other arm's row. */}
      <line
        x1={at(higher)}
        y1={armY(rows[0].y) - 16}
        x2={at(higher)}
        y2={armY(rows[1].y)}
        stroke={BRICK}
        strokeOpacity="0.7"
        strokeWidth="1.2"
        strokeDasharray="3 4"
        strokeLinecap="round"
      />

      {rows.map(({ side, value, y }) => {
        const hue = HUE[side];
        const tip = at(value);
        const lineY = armY(y);
        const floor = floorY(y);
        const hatch = [];
        for (
          let fx = figureX - 113 * scale;
          fx < figureX + 136 * scale;
          fx += 9
        )
          hatch.push(`M${fx.toFixed(1)} ${floor} l-6 8`);
        return (
          <g key={side}>
            <path
              d={hatch.join(" ")}
              fill="none"
              stroke="#c9c9d3"
              strokeWidth="1"
              strokeLinecap="round"
            />
            <line
              x1={figureX - 127 * scale}
              y1={floor}
              x2={figureX + 139 * scale}
              y2={floor}
              stroke={GHOST}
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <SeatedPusher side={side} x={figureX} y={y} scale={scale} />
            <text
              x={L.labelX}
              y={y - 139 * scale}
              fontFamily={JUMP_MONO}
              fontSize={L.label}
              fontWeight="600"
              letterSpacing="0.12em"
              fill={hue.ink}
            >
              {side === "left" ? "LEFT ARM" : "RIGHT ARM"}
            </text>
            <text
              x={start + 4}
              y={lineY - 12}
              fontFamily={JUMP_MONO}
              fontSize={L.small - 1}
              letterSpacing="0.14em"
              fill="#6e6e7a"
            >
              PUSH
            </text>
            {/* The force, as an arrow away from the hand. */}
            <line
              x1={start}
              y1={lineY}
              x2={tip - L.head + 4}
              y2={lineY}
              stroke={hue.ink}
              strokeWidth={L.shaft}
            />
            <path
              d={`M${tip} ${lineY} l${-L.head} ${-L.head * 0.53} v${L.head * 1.06} Z`}
              fill={hue.ink}
            />
            <text
              x={tip}
              y={value < higher ? lineY - 14 : lineY + L.value + 10}
              textAnchor="end"
              fontFamily={JUMP_SANS}
              fontSize={L.value}
              fontWeight="600"
              fill={hue.ink}
            >
              {value} lbf
            </text>
            {value < higher && (
              <>
                <line
                  x1={tip + 4}
                  y1={lineY}
                  x2={at(higher)}
                  y2={lineY}
                  stroke={BRICK}
                  strokeWidth="1.6"
                  strokeDasharray="4 4"
                  strokeLinecap="round"
                />
                <text
                  x={tip + 6}
                  y={lineY + L.note + 8}
                  fontFamily={JUMP_SANS}
                  fontSize={L.note}
                  fontStyle="italic"
                  fontWeight="500"
                  fill={BRICK}
                >
                  {Math.round(gapPct)}% lower
                </text>
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}

// A push-up on the plates, phase by phase, seen head-on from the floor in
// front of him, so his left arm is on the right of each picture. The arm
// whose hand carried more of the load is coloured, blue for the left and
// orange for the right, brighter for a bigger gap; the other arm is faint.
type PushUpPhase = {
  name: string;
  note: string;
  // Newtons through each hand in that phase.
  left: number;
  right: number;
  pose: "top" | "mid" | "bottom";
};

// Shoulder height above the floor, and where the elbow sits, for each pose.
const PUSH_UP_POSE = {
  top: { rise: 96, elbow: [40, 48] },
  mid: { rise: 62, elbow: [62, 42] },
  bottom: { rise: 30, elbow: [66, 45] },
} as const;

function PushUpFront({ phase }: { phase: PushUpPhase }) {
  const cx = 75;
  const floor = 132;
  const { rise, elbow } = PUSH_UP_POSE[phase.pose];
  const sy = floor - rise;
  const higher = Math.max(phase.left, phase.right);
  const gapPct = ((higher - Math.min(phase.left, phase.right)) / higher) * 100;
  const more: LegSide = phase.left >= phase.right ? "left" : "right";
  const level = glow(gapPct);
  const slight = level < SLIGHT;
  // His left arm is on the right of the picture.
  const arm = (side: LegSide) => {
    const out = side === "left" ? 1 : -1;
    const tone: Tone = side === more ? "more" : slight ? "plain" : "less";
    const shoulder: Pt = [cx + out * 30, sy];
    const bend: Pt = [cx + out * elbow[0], floor - elbow[1]];
    const hand: Pt = [cx + out * 46, floor - 5];
    const stroke =
      tone === "more" && !slight
        ? HUE[side].ink
        : tone === "less"
          ? GHOST
          : INK;
    return (
      <g key={side}>
        <Piece
          d={bar(shoulder, bend, 9, 7.5)}
          tone={tone}
          level={level}
          side={side}
        />
        <Piece
          d={bar(bend, hand, 7.5, 5.5)}
          tone={tone}
          level={level}
          side={side}
        />
        <Ball at={shoulder} r={7} tone={tone} level={level} side={side} />
        <Ball at={bend} r={7.5} tone={tone} level={level} side={side} />
        <ellipse
          cx={hand[0]}
          cy={floor - 3.5}
          rx="9.5"
          ry="4"
          fill="#ffffff"
          stroke={stroke}
          strokeWidth="1.5"
        />
      </g>
    );
  };
  const hips = Math.min(sy + 34, floor - 9);
  const hatch = [];
  for (let x = 12; x < 146; x += 9) hatch.push(`M${x} ${floor} l-6 8`);

  return (
    <svg
      viewBox="0 0 150 144"
      aria-hidden="true"
      className="block h-auto w-full max-w-[150px]"
    >
      <JumpDefs />
      <path
        d={hatch.join(" ")}
        fill="none"
        stroke="#c9c9d3"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <line
        x1="4"
        y1={floor}
        x2="146"
        y2={floor}
        stroke={GHOST}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* The body going back to the feet, behind the arms. */}
      <g
        stroke={INK}
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <ellipse cx={cx - 8} cy={floor - 3.5} rx="5" ry="3.5" fill="#ffffff" />
        <ellipse cx={cx + 8} cy={floor - 3.5} rx="5" ry="3.5" fill="#ffffff" />
        <path
          d={`M${cx - 34} ${sy - 9} H${cx + 34} L${cx + 15} ${hips} H${cx - 15} Z`}
          fill="#ffffff"
        />
        <path
          d={`M${cx} ${sy + 6} V${hips}`}
          fill="none"
          strokeWidth="1"
          strokeOpacity="0.4"
        />
      </g>
      {arm("right")}
      {arm("left")}
      {/* The head, face on, hair across the top. */}
      <circle
        cx={cx}
        cy={sy - 8}
        r="17"
        fill="#ffffff"
        stroke={INK}
        strokeWidth="1.5"
      />
      <path
        d={`M${cx - 16.4} ${sy - 12.5} A17 17 0 0 1 ${cx + 16.4} ${sy - 12.5} Q${cx} ${sy - 21} ${cx - 16.4} ${sy - 12.5} Z`}
        fill={INK}
        stroke={INK}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PushUpPhases({
  phases,
  note,
}: {
  phases: PushUpPhase[];
  note: string;
}) {
  return (
    <div className="w-full border-t border-[var(--bs-grey-200)] pt-5">
      <span className="mb-4 block text-center font-mono text-[10px] uppercase leading-[1.4] tracking-[0.14em] text-[var(--bs-grey-600)]">
        A push-up on the plates · the load through each hand
      </span>
      <div className="flex flex-wrap justify-center gap-x-2 gap-y-6">
        {phases.map((phase) => {
          const higher = Math.max(phase.left, phase.right);
          const gapPct =
            ((higher - Math.min(phase.left, phase.right)) / higher) * 100;
          const more: LegSide = phase.left >= phase.right ? "left" : "right";
          const lower = more === "left" ? "right" : "left";
          const even = glow(gapPct) < SLIGHT;
          return (
            <div
              key={phase.name}
              className="flex w-[136px] flex-col items-center text-center max-sm:w-[calc(50%-4px)]"
            >
              <span className="font-mono text-[10px] uppercase leading-[1.4] tracking-[0.14em] text-[var(--bs-ink)]">
                {phase.name}
              </span>
              <span className="mb-2 text-[11px] text-[var(--bs-grey-600)]">
                {phase.note}
              </span>
              <PushUpFront phase={phase} />
              <span
                className="mt-2 text-[13px] font-semibold leading-[1.25]"
                style={{ color: even ? "var(--bs-ink)" : HUE[more].ink }}
              >
                {even
                  ? "about even"
                  : more === "left"
                    ? "more on his left →"
                    : "← more on his right"}
              </span>
              <span className="mt-[2px] text-[11px] tabular-nums text-[var(--bs-grey-600)]">
                {lower} {Math.round(gapPct)}% lower
              </span>
            </div>
          );
        })}
      </div>
      <p className="mx-auto mt-5 max-w-[620px] text-center text-[11.5px] leading-[1.5] text-[var(--bs-grey-600)]">
        {note}
      </p>
    </div>
  );
}

// One drawing with its heading above and its reading below.
function Study({
  move,
  gap,
  detail,
  divided = false,
  chart = false,
  children,
}: {
  move: string;
  gap: string;
  detail: string;
  divided?: boolean;
  // A chart beside the figures: as tall as they are, centred in that height,
  // and divided from them only where it sits on their row.
  chart?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`flex max-w-full flex-col items-center text-center max-sm:w-full ${
        divided
          ? "border-l border-[var(--bs-grey-200)] pl-8 max-sm:border-l-0 max-sm:pl-0"
          : ""
      } ${
        chart
          ? "self-stretch xl:border-l xl:border-[var(--bs-grey-200)] xl:pl-8"
          : ""
      }`}
    >
      <span className="mb-3 font-mono text-[10px] uppercase leading-[1.4] tracking-[0.14em] text-[var(--bs-grey-600)]">
        {move}
      </span>
      {chart ? (
        <div className="flex flex-1 items-center">{children}</div>
      ) : (
        children
      )}
      <span className="mt-3 text-[17px] font-semibold leading-[1.2] tabular-nums text-[var(--bs-ink)]">
        {gap}
      </span>
      <span className="mt-1 text-[12px] tabular-nums text-[var(--bs-grey-600)]">
        {detail}
      </span>
    </div>
  );
}

function Tile({
  move,
  gap,
  detail,
  children,
}: {
  move: string;
  gap: string;
  detail?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex w-[168px] flex-col items-center text-center max-sm:w-[calc(50%-6px)]">
      <span className="mb-2 min-h-[28px] font-mono text-[10px] uppercase leading-[1.4] tracking-[0.1em] text-[var(--bs-grey-600)]">
        {move}
      </span>
      {children}
      <span className="mt-2 text-[13px] font-semibold tabular-nums text-[var(--bs-ink)]">
        {gap}
      </span>
      {detail && (
        <span className="mt-[2px] text-[11px] tabular-nums text-[var(--bs-grey-600)]">
          {detail}
        </span>
      )}
    </div>
  );
}

function Frame({ children }: { children: ReactNode }) {
  return (
    <div className="mt-5 flex w-fit max-w-full flex-wrap items-start gap-x-8 gap-y-6 max-sm:w-full max-sm:gap-x-3 border border-[var(--bs-grey-200)] bg-white px-6 py-5 max-sm:px-3">
      {children}
    </div>
  );
}

export type CaseFigureKey = "knees" | "oneLeg" | "push" | "shoulder" | "twoLeg";

// Every figure is from that client's report, as the case beside it states.
export function CaseFigure({ figure }: { figure: CaseFigureKey }) {
  if (figure === "knees") {
    return (
      <Frame>
        <Study
          move="Single-leg sit to stand"
          gap="Even force, each knee moving inward"
          detail="force within 3% · knee position seen, not measured"
        >
          <OneLegPair
            left={190}
            right={185}
            pose={STAND_ON_LEFT}
            grounded
            kneesIn
            label="Single-leg sit to stand, each knee moving inward"
          />
        </Study>
      </Frame>
    );
  }

  if (figure === "oneLeg") {
    return (
      <Frame>
        <Tile move="Jumping from both feet" gap="Even" detail="248 / 250 lbf">
          <Legs />
        </Tile>
        <Tile
          move="Pulling on one leg"
          gap="Left 8.7% lower"
          detail="488 / 535 lbf"
        >
          <Legs more="right" gapPct={8.7} />
        </Tile>
        <Tile
          move="On one leg, eyes closed"
          gap="Left moved further"
          detail="side-to-side range"
        >
          <Bars left={47} right={38} unit="mm" />
        </Tile>
      </Frame>
    );
  }

  if (figure === "push") {
    return (
      <Frame>
        <div className="flex max-w-full flex-col items-center gap-6">
          <Study
            move="Single-arm push, seated"
            gap="Left about 14% lower"
            detail="one arm at a time, on both attempts"
          >
            <PushStudy left={75.7} right={88.3} />
            <PushStudy left={75.7} right={88.3} narrow />
          </Study>
          <PushUpPhases
            phases={[
              {
                name: "Start",
                note: "still, at the top",
                left: 219.8,
                right: 170.9,
                pose: "top",
              },
              {
                name: "Lowering ↓",
                note: "moving down",
                left: 181.3,
                right: 142.6,
                pose: "mid",
              },
              {
                name: "Bottom",
                note: "braking to a stop",
                left: 220.0,
                right: 237.5,
                pose: "bottom",
              },
              {
                name: "Pushing ↑",
                note: "back up",
                left: 200.8,
                right: 226.3,
                pose: "mid",
              },
              {
                name: "End",
                note: "back at the top",
                left: 201.1,
                right: 196.4,
                pose: "top",
              },
            ]}
            note="Seen head-on from the floor in front of him, so his left arm is on the right of each picture. This is the first and deepest of three push-ups; the other two leaned the same way in every phase."
          />
        </div>
      </Frame>
    );
  }

  if (figure === "shoulder") {
    return (
      <Frame>
        <div className="min-w-0 max-w-full">
          <span className="mb-2 block font-mono text-[10px] uppercase leading-[1.4] tracking-[0.1em] text-[var(--bs-grey-600)]">
            Shoulder hold, at three arm positions
          </span>
          <div className="max-w-full overflow-x-auto">
            <ShoulderStudy
              holds={[
                {
                  name: "Straight overhead",
                  left: 17.8,
                  right: 21.4,
                  gapPct: 16.8,
                  lower: "left",
                  angle: 8,
                },
                {
                  name: "Angled overhead",
                  left: 15.5,
                  right: 17.5,
                  gapPct: 11.5,
                  lower: "left",
                  angle: 47,
                },
                {
                  name: "Out to the side",
                  left: 13.9,
                  right: 14.2,
                  gapPct: 1.6,
                  lower: "left",
                  angle: 90,
                },
              ]}
            />
          </div>
        </div>
      </Frame>
    );
  }

  return (
    <Frame>
      <Study
        move="Jumping on one leg"
        gap="Even"
        detail="left and right within 2%"
      >
        <OneLegPair
          left={536}
          right={527}
          pose={HOP_OFF_LEFT}
          label="Jumping on one leg"
        />
      </Study>
      <Study
        move="Jumping from both feet"
        gap="Left about 13% lower"
        detail="on every jump"
        divided
      >
        <JumpBothFeet lower="left" gapPct={12.9} />
      </Study>
      <Study
        move="Holding a squat against a fixed bar"
        gap="Left 9 to 22% lower"
        detail="start to peak, on all three full efforts · strongest shown"
        chart
      >
        <HoldCurve />
      </Study>
    </Frame>
  );
}

export function CaseFigureKeyLine() {
  return (
    <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10.5px] tracking-[0.06em] text-[var(--bs-grey-600)]">
      <span className="flex items-center gap-2">
        <span
          className="inline-block h-[8px] w-[22px] rounded-full"
          style={{ background: HUE.left.fill }}
        />
        left
      </span>
      <span className="flex items-center gap-2">
        <span
          className="inline-block h-[8px] w-[22px] rounded-full"
          style={{ background: HUE.right.fill }}
        />
        right
      </span>
      <span>the side that did more is shaded · paler for a smaller gap</span>
    </p>
  );
}
