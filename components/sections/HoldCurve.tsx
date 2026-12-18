// One effort of a two-leg squat hold against a fixed bar, drawn from its
// force recording: each leg's force over about four seconds. The readings are
// that effort's own, averaged over each 0.08 seconds, in pounds of force.
// Every position is computed from them, so the lines, the shading and the
// markers cannot disagree.

const MONO = "var(--font-ibm-mono), ui-monospace, monospace";
const SANS = "var(--font-inter), system-ui, sans-serif";

const LEFT = { line: "#7b7bff", ink: "#4f4fcc" };
const RIGHT = { line: "#f2853a", ink: "#b9541c" };
const GRID = "#e4e4ec";
const AXIS = "#b5b5c0";
const LABEL = "#6e6e7a";

// Seconds, counted from the start of the push.
const FIRST = -0.968;
const STEP = 0.08;
const PEAK = 2.48;

const left = [
  110, 109, 110, 104, 101, 103, 108, 120, 146, 170, 188, 206, 218, 231, 251,
  274, 283, 294, 306, 330, 344, 358, 365, 365, 369, 378, 388, 391, 397, 402,
  402, 389, 378, 365, 356, 358, 361, 366, 377, 390, 405, 419, 423, 424, 419,
  409, 392, 376, 324, 246, 184, 151,
];
const right = [
  117, 111, 113, 114, 122, 136, 143, 152, 174, 192, 221, 252, 277, 305, 330,
  358, 390, 406, 414, 425, 431, 436, 440, 446, 461, 471, 481, 485, 492, 502,
  510, 501, 492, 484, 476, 478, 475, 475, 480, 494, 506, 511, 513, 517, 517,
  509, 500, 480, 406, 283, 197, 158,
];

// Drawn narrow so its words stay a readable size on a phone, where the chart
// is as wide as the screen allows.
const W = 360;
const H = 230;
const X0 = 42;
const X1 = 352;
const Y0 = 30;
const Y1 = 184;
const T0 = -1;
const T1 = 3.2;
const TOP = 560;

const x = (t: number) => X0 + ((t - T0) / (T1 - T0)) * (X1 - X0);
const y = (lbf: number) => Y1 - (lbf / TOP) * (Y1 - Y0);
const at = (i: number) => FIRST + i * STEP;
const point = (v: number, i: number) =>
  `${x(at(i)).toFixed(1)},${y(v).toFixed(1)}`;
const path = (values: number[]) => `M${values.map(point).join(" L")}`;

// The space between the two lines, so the lead can be seen as an area.
const between = `M${right.map(point).join(" L")} L${left
  .map(point)
  .reverse()
  .join(" L")} Z`;

// Where each line is named: where the two dip before the peak, so each name
// sits clear of its own line and of both markers.
const NAMED = 35;

export function HoldCurve() {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Each leg's force through one squat hold, second by second. The right leg's line sits above the left's from the start of the push to its peak."
      className="h-auto w-[400px] max-w-full"
      style={{ fontFamily: SANS }}
    >
      {[200, 400].map((lbf) => (
        <g key={lbf}>
          <line x1={X0} x2={X1} y1={y(lbf)} y2={y(lbf)} stroke={GRID} />
          <text
            x={X0 - 6}
            y={y(lbf) + 3.5}
            textAnchor="end"
            fontSize="11.5"
            fill={LABEL}
            style={{ fontFamily: MONO }}
          >
            {lbf}
          </text>
        </g>
      ))}
      <text
        x={X0 - 6}
        y={y(TOP) + 9}
        textAnchor="end"
        fontSize="11.5"
        fill={LABEL}
        style={{ fontFamily: MONO }}
      >
        lbf
      </text>

      <path d={between} fill={RIGHT.line} opacity="0.2" />

      {[
        { t: 0, name: "push starts", anchor: "start" as const, dx: -2 },
        { t: PEAK, name: "peak", anchor: "middle" as const, dx: 0 },
      ].map((mark) => (
        <g key={mark.name}>
          <line
            x1={x(mark.t)}
            x2={x(mark.t)}
            y1={Y0 - 6}
            y2={Y1}
            stroke={AXIS}
            strokeDasharray="2 3"
          />
          <text
            x={x(mark.t) + mark.dx}
            y={Y0 - 11}
            textAnchor={mark.anchor}
            fontSize="12"
            fill={LABEL}
          >
            {mark.name}
          </text>
        </g>
      ))}

      <path
        d={path(left)}
        fill="none"
        stroke={LEFT.line}
        strokeWidth="2.4"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        d={path(right)}
        fill="none"
        stroke={RIGHT.line}
        strokeWidth="2.4"
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      <text
        x={x(at(NAMED))}
        y={y(right[NAMED]) - 14}
        textAnchor="middle"
        fontSize="13"
        fontWeight="600"
        fill={RIGHT.ink}
      >
        right leg
      </text>
      <text
        x={x(at(NAMED))}
        y={y(left[NAMED]) + 19}
        textAnchor="middle"
        fontSize="13"
        fontWeight="600"
        fill={LEFT.ink}
      >
        left leg
      </text>

      <line x1={X0} x2={X1} y1={Y1} y2={Y1} stroke={AXIS} />
      {[0, 1, 2, 3].map((t) => (
        <g key={t}>
          <line x1={x(t)} x2={x(t)} y1={Y1} y2={Y1 + 4} stroke={AXIS} />
          <text
            x={x(t)}
            y={Y1 + 17}
            textAnchor="middle"
            fontSize="11.5"
            fill={LABEL}
            style={{ fontFamily: MONO }}
          >
            {t}
          </text>
        </g>
      ))}
      <text
        x={X1}
        y={Y1 + 34}
        textAnchor="end"
        fontSize="11.5"
        fill={LABEL}
        style={{ fontFamily: MONO }}
      >
        seconds
      </text>
    </svg>
  );
}
