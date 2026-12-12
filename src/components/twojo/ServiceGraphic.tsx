import { useId } from "react";
import type { Service } from "./routes";

function Mobile() {
  const frame = useId();
  return (
    <g transform="rotate(-12 300 245)">
      <defs>
        <clipPath id={frame}>
          <rect x="199" y="46" width="202" height="398" rx="28" />
        </clipPath>
      </defs>
      <rect
        x="179"
        y="39"
        width="228"
        height="426"
        rx="40"
        fill="#151f26"
        stroke="#526471"
      />
      <rect
        x="186"
        y="32"
        width="228"
        height="426"
        rx="40"
        fill="#0e1419"
        stroke="#a2bbc9"
        strokeWidth="2"
      />
      <path
        d="M181 136v36m0 13v36m238-56v48"
        stroke="#91a9b5"
        strokeWidth="3"
      />
      <g clipPath={`url(#${frame})`}>
        <rect x="199" y="46" width="202" height="398" fill="#1e2930" />
        <image
          x="199"
          y="90"
          width="202"
          height="258"
          preserveAspectRatio="xMidYMid slice"
          href="/assets/images/matterhorn-mobile.jpg"
          style={{ filter: "grayscale(1)" }}
        />
        <rect
          x="199"
          y="90"
          width="202"
          height="258"
          fill="#2279a4"
          opacity=".32"
        />
        <path
          d="M266 90v258m68-258v258M199 176h202m-202 86h202"
          stroke="#fff"
          strokeOpacity=".38"
        />
      </g>
      <rect x="269" y="59" width="62" height="15" rx="7.5" fill="#080b0f" />
      <circle
        cx="300"
        cy="392"
        r="28"
        fill="none"
        stroke="white"
        strokeWidth="2"
      />
      <circle cx="300" cy="392" r="22" fill="white" />
      <path d="M270 434h60" stroke="white" strokeWidth="3" />
      <rect x="220" y="378" width="28" height="28" rx="5" fill="#4d6875" />
      <path
        d="M355 395a12 12 0 1 1 20 5m-1-10v12h12"
        fill="none"
        stroke="white"
        strokeWidth="2"
      />
      <g fill="none" stroke="var(--accent)" strokeWidth="2.5">
        <path d="M272 175h-12v12m80 0v-12h-12m-56 80h-12v-12m80 0v12h-12M291 215h18m-9-9v18" />
        <path d="M217 130H92v53m274 118h124v50" strokeWidth="1" />
      </g>
      <g fill="var(--accent)">
        <circle cx="92" cy="183" r="5" />
        <circle cx="490" cy="351" r="5" />
      </g>
    </g>
  );
}

function Business() {
  return (
    <g transform="translate(5 16) skewY(-7)">
      <rect
        x="40"
        y="140"
        width="418"
        height="285"
        rx="14"
        fill="#132029"
        stroke="#345461"
      />
      <rect
        x="64"
        y="116"
        width="418"
        height="285"
        rx="14"
        fill="#192b36"
        stroke="#486979"
      />
      <rect
        x="88"
        y="92"
        width="418"
        height="285"
        rx="14"
        fill="#161d22"
        stroke="#96aebb"
        strokeWidth="1.5"
      />
      <path d="M88 134h418m-306 0v243" stroke="#43535d" />
      {[111, 127, 143].map((x) => (
        <circle
          key={x}
          cx={x}
          cy="113"
          r="4"
          fill={x === 111 ? "var(--accent)" : "#677b88"}
        />
      ))}
      <rect x="105" y="160" width="78" height="24" rx="5" fill="#214b63" />
      <path d="M116 172h49" stroke="var(--accent)" strokeWidth="4" />
      <path
        d="M116 208h54m-54 32h40m-40 32h54m-54 32h35M228 165h88m-88 16h57"
        stroke="#697c88"
        strokeWidth="4"
      />
      <path
        d="M228 238h242m-242 48h242m-242 48h242"
        stroke="#43535d"
        strokeDasharray="4 5"
      />
      {[62, 82, 58, 113, 93, 128, 110, 136].map((height, i) => (
        <rect
          key={i}
          x={228 + i * 31}
          y={334 - height}
          width="15"
          height={height}
          fill="#265571"
        />
      ))}
      <path
        d="M228 292l38-37 42 17 40-48 30 9 52-62"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="4"
      />
      <rect
        x="382"
        y="261"
        width="180"
        height="84"
        rx="10"
        fill="#132e3e"
        stroke="var(--accent)"
        strokeWidth="1.5"
      />
      <circle cx="422" cy="303" r="19" fill="var(--accent)" />
      <path
        d="M413 303l6 6 12-13"
        stroke="#101214"
        strokeWidth="3"
        fill="none"
      />
      <path d="M458 295h77m-77 16h52" stroke="#d3eeff" strokeWidth="5" />
    </g>
  );
}

function Interactive() {
  // Grid coordinates put the far tiles first in the isometric projection.
  const tiles = [
    [0, 0, 38],
    [0, 1, 58],
    [1, 0, 55],
    [2, 0, 80],
    [0, 2, 35],
    [1, 1, 32],
    [3, 0, 122],
    [2, 1, 42],
    [0, 3, 72],
    [1, 2, 48],
    [4, 0, 154],
    [3, 1, 82],
    [2, 2, 32],
    [1, 3, 99],
    [4, 1, 120],
    [3, 2, 58],
    [2, 3, 50],
    [1, 4, 56],
    [4, 2, 32],
    [3, 3, 78],
    [2, 4, 84],
    [4, 3, 62],
    [3, 4, 54],
  ];
  return (
    <g transform="translate(300 187)">
      {tiles.map(([x, y, h]) => {
        const lit =
          (x === 1 && y === 3) || (x === 3 && y === 3) || (x === 4 && y === 0);
        return (
          <g
            key={x + "-" + y}
            transform={`translate(${(x - y) * 61} ${(x + y) * 31 - h})`}
            stroke={lit ? "#88dfff" : "#536976"}
            strokeLinejoin="round"
          >
            <path
              d={`M-56 0l56 28v${h}l-56-28Z`}
              fill={lit ? "#1583b5" : "#1d303c"}
            />
            <path
              d={`M56 0L0 28v${h}l56-28Z`}
              fill={lit ? "#0f5376" : "#111d26"}
            />
            <path
              d="M-56 0l56-28L56 0 0 28Z"
              fill={lit ? "var(--accent)" : "#344c5b"}
            />
          </g>
        );
      })}
      <path d="M244-30v-110" stroke="#ecf9ff" strokeWidth="4" />
      <path d="M242-140l-64 12 18 14-18 22 64-12Z" fill="var(--accent)" />
      <path
        d="M-122-5Q-94-172 0-65T206-88"
        stroke="#aae5ff"
        strokeDasharray="5 8"
        strokeWidth="2"
        fill="none"
      />
      <g transform="translate(-122 -24)" stroke="#e9faff" strokeWidth="1.6">
        <path d="M-28 0L0-14 28 0 0 14Z" fill="#f2fbff" />
        <path d="M-28 0L0 14v32l-28-14Z" fill="#9bdeff" />
        <path d="M28 0L0 14v32l28-14Z" fill="#51b4e3" />
      </g>
    </g>
  );
}

const art = { mobile: Mobile, application: Business, interactive: Interactive };
export default function ServiceGraphic({ service }: { service: Service }) {
  const Illustration = art[service];
  return (
    <svg viewBox="0 0 600 490" className="service-graphic" aria-hidden="true">
      <path
        d="M0 50V20h30m540 0h30v30M0 440v30h30m540 0h30v-30"
        stroke="#65717b"
        strokeWidth="2"
        fill="none"
      />
      <Illustration />
    </svg>
  );
}
