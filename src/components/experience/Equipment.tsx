import { useId } from "react";
import { useExperienceCopy } from "./content";

const fingerprint = "/assets/experience/fingerprint.webp";

function Laptop() {
  return (
    <g stroke="#575a54" strokeWidth="2" fill="#ebede8">
      <rect x="133" y="134" width="224" height="148" rx="9" />
      <rect x="141" y="142" width="208" height="132" rx="3" fill="white" />
      <path d="M118 282h254v3q-3 7-15 7H133q-12 0-15-7Z" />
      <path d="M222 282v4h46v-4M142 160h206" strokeWidth="1.5" />
      <g stroke="none" fill="#9c9f97">
        <circle cx="318" cy="151" r="2" />
        <circle cx="328" cy="151" r="2" />
        <circle cx="338" cy="151" r="2" />
      </g>
      <image
        href={fingerprint}
        x="212"
        y="182"
        width="68"
        height="68"
        opacity=".7"
      />
      <path
        d="M218 178h-8v8m72 0v-8h-8m0 74h8v-8m-72 0v8h8M292 161v112M304 179h32m-32 9h25m-25 9h32m-32 9h19m-19 20h32m-32 9h28m-28 9h20"
        stroke="#969990"
        strokeWidth="1.5"
        fill="none"
      />
    </g>
  );
}

function Camera() {
  return (
    <g stroke="#444740" strokeWidth="2" strokeLinejoin="round" fill="#fafbf8">
      {/* Tripod and mounting plate */}
      <path d="M89 221h43v22H89zM104 243h13v75h-13z" />
      <path d="M91 241h15l-50 109H42zm24 0h15l49 109h-14z" />
      <path d="m60 309 13 6m75 0 13-6M104 303h13" strokeWidth="7" />
      <path d="M81 214h59v14H81zm6 20h47v12H87z" fill="#c3c6bd" />
      {/* Hot shoe flash */}
      <path d="M87 59h47l-5 18v24H92V77zM84 100h53v8H84z" />
      <rect x="70" y="14" width="81" height="51" rx="7" />
      <rect x="77" y="21" width="67" height="36" rx="3" fill="#e1e4dc" />
      <path
        d="M79 29h63m-63 7h63m-63 7h63m-63 7h63"
        stroke="#a1a59b"
        strokeWidth="1.2"
      />
      <path d="M98 80h25v12H98z" fill="#62665e" />
      {/* Camera body and concentric lens controls */}
      <rect x="24" y="118" width="38" height="12" rx="4" />
      <rect x="157" y="116" width="36" height="13" rx="4" />
      <path d="M12 144q0-15 14-15h41l13-21h61l13 21h43q11 0 11 11v66q0 13-13 13H24q-12 0-12-13z" />
      <path
        d="M13 151h25q12 0 12 13v54H25q-12 0-12-13Zm160 2h34v53q0 12-12 12h-22Z"
        fill="#d6d9d0"
      />
      <path
        d="M22 161v46m8-46v46m8-46v46m-16-66h23m54-22h23"
        strokeWidth="1.6"
        stroke="#82877b"
      />
      <circle cx="185" cy="141" r="4" />
      <g transform="translate(111 174)">
        <circle r="57" fill="#d6d9d0" />
        <circle r="50" strokeWidth="6" strokeDasharray="1.5 3.3" />
        <circle r="44" />
        <circle r="36" fill="#555950" />
        <circle r="28" fill="#30332f" stroke="#a6ada0" strokeWidth="1.5" />
        <circle r="18" fill="#1e211d" stroke="#585d55" />
        <circle
          cx="-10"
          cy="-11"
          r="7"
          fill="white"
          stroke="none"
          opacity=".85"
        />
        <circle
          cx="10"
          cy="11"
          r="3.5"
          fill="white"
          stroke="none"
          opacity=".55"
        />
      </g>
    </g>
  );
}

function Phone() {
  return (
    <g transform="translate(495 24) rotate(6 80 160)">
      <rect x="-3" y="71" width="9" height="34" rx="3" fill="#232420" />
      <rect x="-3" y="113" width="9" height="34" rx="3" fill="#232420" />
      <rect x="155" y="95" width="9" height="48" rx="3" fill="#232420" />
      <rect
        width="162"
        height="326"
        rx="31"
        fill="var(--ink)"
        stroke="#454842"
        strokeWidth="3"
      />
      <rect x="7" y="7" width="148" height="312" rx="24" fill="white" />
      <rect x="57" y="14" width="48" height="13" rx="6.5" fill="var(--ink)" />
      <image href={fingerprint} x="21" y="88" width="120" height="120" />
      <path
        d="M41 85H24v17m114 0V85h-17M24 194v17h17m80 0h17v-17"
        stroke="var(--accent)"
        strokeWidth="3.5"
        fill="none"
      />
      <text
        x="81"
        y="255"
        textAnchor="middle"
        fontWeight="700"
        fontSize="24"
        letterSpacing="-1.4"
        fill="var(--ink)"
      >
        SPUFO
      </text>
      <rect x="54" y="307" width="54" height="4" rx="2" fill="var(--ink)" />
    </g>
  );
}

function EquipmentIllustration() {
  const gridId = useId();
  return (
    <svg
      className="equipment-illustration"
      viewBox="0 0 684 372"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id={gridId}
          width="16"
          height="16"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="8" cy="8" r="1" fill="#b9beb2" />
        </pattern>
      </defs>
      <rect x="8" y="8" width="668" height="352" fill={`url(#${gridId})`} />
      <path
        d="M0 8h16M8 0v16M0 360h16m-8-8v16M668 8h16m-8-8v16m-8 344h16m-8-8v16"
        stroke="#8e9289"
        strokeWidth="1.5"
      />
      <Laptop />
      <Camera />
      <path
        d="M380 188h81l-24-24m24 24-24 24"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="5"
      />
      <Phone />
    </svg>
  );
}

export default function Equipment() {
  const { equipment } = useExperienceCopy();
  return (
    <section
      id="equipment"
      className="equipment"
      tabIndex={-1}
      aria-labelledby="equipment-heading"
    >
      <div className="feature-spread section-wrap">
        <div className="feature-copy">
          <p className="eyebrow section-label">{equipment.label}</p>
          <h2 id="equipment-heading">
            {equipment.title}
            <span className="period">.</span>
          </h2>
          <p>{equipment.body}</p>
        </div>
        <EquipmentIllustration />
      </div>
    </section>
  );
}
