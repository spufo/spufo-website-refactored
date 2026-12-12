import { useId } from "react";

function PrintSheet({
  image,
  number,
  transform,
}: {
  image: string;
  number: string;
  transform: string;
}) {
  return (
    <g transform={transform} className="print-sheet">
      <rect width="243" height="310" rx="3" fill="#fff" stroke="#deded9" />
      <image
        href={`/assets/experience/${image}.webp`}
        x="16"
        y="42"
        width="211"
        height="211"
      />
      <path d="M17 36h209 M17 260h209" stroke="#cccfc7" />
      <circle cx="22" cy="21" r="4" fill="var(--accent)" />
      <text x="35" y="25" fontSize="13">
        FIG. {number}
      </text>
      <text x="226" y="25" fontSize="13" textAnchor="end">
        .nist
      </text>
    </g>
  );
}

// An editorial illustration. The only documents shown are synthetic prints.
export default function CaseFolder() {
  const coverId = useId();
  return (
    <svg className="case-folder" viewBox="0 0 640 550" aria-hidden="true">
      <defs>
        <linearGradient id={coverId} x1="0" y1="0" x2="0.6" y2="1">
          <stop stopColor="#ff8b51" />
          <stop offset="0.36" stopColor="#ff722e" />
          <stop offset="1" stopColor="#ff5d20" />
        </linearGradient>
      </defs>
      <g transform="rotate(-5 320 275)">
        <path
          fill="#df4912"
          d="M79 448V162Q79 148 93 148H243L275 175H545Q560 175 560 190V448Q560 463 545 463H94Q79 463 79 448Z"
        />
        <PrintSheet
          image="palm"
          number="03"
          transform="translate(365 53) rotate(18)"
        />
        <PrintSheet
          image="fingerprint"
          number="01"
          transform="translate(86 109) rotate(-14)"
        />
        <g className="folder-cover">
          <path
            fill={`url(#${coverId})`}
            d="M70 279Q70 267 82 267H348Q355 267 361 261L378 244Q384 238 392 238H557Q570 238 570 251L561 452Q561 466 546 466H95Q80 466 80 452Z"
          />
          <path
            d="M89 273H351L381 244H553"
            fill="none"
            stroke="#fff"
            strokeOpacity=".32"
          />
          <path
            d="M104 436H537M104 442H537"
            stroke="#bf350c"
            strokeOpacity=".48"
          />
          <rect x="105" y="304" width="188" height="89" rx="3" fill="#fffdf8" />
          <text x="119" y="322" fontSize="11" letterSpacing="2">
            SPUFO
          </text>
          <path d="M105 333H293" stroke="#c5c5c1" />
          <text x="116" y="377" fontSize="38" letterSpacing="-2">
            .nist
          </text>
          <path
            d="M244 351v25m6-25v25m12-25v25m7-25v25m6-25v25"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M256 351v25m23-25v25"
            stroke="currentColor"
            strokeWidth="4"
          />
          <g stroke="currentColor" strokeWidth="2" fill="none">
            <circle cx="514" cy="396" r="14" />
            <path d="M514 376v40 M494 396h40" />
          </g>
        </g>
      </g>
    </svg>
  );
}
