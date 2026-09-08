import { useId, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Layers,
  Maximize2,
  Minus,
  Plus,
  ScanLine,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useExperienceCopy } from "./content";
import { Reveal } from "./Motion";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

// Both views use the same crop from an existing public product photograph.
const tracePhoto = "/assets/images/About_Image.jpg";
function TracePhoto() {
  return (
    <svg
      x="0"
      y="0"
      width="360"
      height="280"
      viewBox="235 394 300 234"
      preserveAspectRatio="xMidYMid slice"
    >
      <image href={tracePhoto} width="897" height="1024" />
    </svg>
  );
}

// The brand macro has enough detail for inspection; it is illustrative artwork, not a quality result.
function MacroPhoto() {
  return (
    <svg
      x="0"
      y="0"
      width="360"
      height="280"
      viewBox="620 180 700 545"
      preserveAspectRatio="xMidYMid slice"
    >
      <image
        href="/assets/experience/trace-hero.webp"
        width="1536"
        height="1024"
      />
    </svg>
  );
}

function ReferenceInstrument() {
  const { instruments: copy } = useExperienceCopy();
  const [visible, setVisible] = useState(false);
  const reduced = usePrefersReducedMotion();
  const id = useId();
  return (
    <div
      className={`instrument reference-instrument ${visible ? "is-active" : ""}`}
    >
      <div className="instrument-stage reference-stage" id={id}>
        <div className="reference-photo" aria-hidden="true">
          <motion.svg
            className="reference-view"
            initial={false}
            animate={{
              viewBox: visible ? "162 217 391 263" : "110 190 590 520",
            }}
            transition={{
              duration: reduced ? 0 : 1.15,
              ease: [0.16, 1, 0.3, 1],
            }}
            preserveAspectRatio="xMidYMid slice"
          >
            <image href={tracePhoto} width="897" height="1024" />
            <motion.path
              className="reference-outline"
              d="M 195 328 L 505 239 L 545 370 L 222 429 Z"
              initial={false}
              animate={{
                pathLength: visible ? 1 : 0,
                opacity: visible ? 1 : 0,
              }}
              transition={{
                duration: reduced ? 0 : 0.8,
                delay: reduced ? 0 : 0.2,
              }}
            />
          </motion.svg>
          <span className="reference-photo-caption">
            <ScanLine size={13} />
            {visible ? "ArUco" : "SPUFO"}
            <span>01</span>
          </span>
        </div>
      </div>
      <div className="instrument-controls">
        <button
          type="button"
          className="instrument-button"
          aria-pressed={visible}
          aria-controls={id}
          onClick={() => setVisible(!visible)}
        >
          <span>{visible ? <Minus size={16} /> : <Plus size={16} />}</span>
          {visible ? copy.hideReference : copy.reference}
        </button>
        <p className="instrument-status" aria-live="polite">
          {visible ? copy.referenceOn : copy.referenceOff}
        </p>
      </div>
    </div>
  );
}

function LensInstrument() {
  const { instruments: copy } = useExperienceCopy();
  const [position, setPosition] = useState(50);
  const clipId = useId();
  const inputId = useId();
  const x = 88 + position * 1.84;
  return (
    <div className="instrument lens-instrument">
      <div className="instrument-stage lens-stage" aria-hidden="true">
        <svg viewBox="0 0 360 280" className="lens-drawing">
          <defs>
            <clipPath id={clipId}>
              <circle cx={x} cy="133" r="65" />
            </clipPath>
          </defs>
          <MacroPhoto />
          <circle className="lens-shadow" cx={x + 6} cy="141" r="72" />
          <g clipPath={`url(#${clipId})`}>
            <g
              className="lens-detail"
              transform={`translate(${x} 133) scale(2.1) translate(${-x} -133)`}
            >
              <MacroPhoto />
            </g>
          </g>
          <circle className="lens-rim" cx={x} cy="133" r="69" />
          <circle className="lens-inner-rim" cx={x} cy="133" r="65" />
          <path
            className="lens-crosshair"
            d={`M ${x - 7} 133 h 14 M ${x} 126 v 14`}
          />
          <path className="lens-handle" d={`M ${x + 49} 184 l 25 27`} />
          <text x={x} y="235" textAnchor="middle" className="lens-label">
            2.1×
          </text>
        </svg>
      </div>
      <div className="instrument-controls">
        <label className="instrument-range-label" htmlFor={inputId}>
          <Maximize2 size={16} />
          {copy.inspect}
        </label>
        <input
          id={inputId}
          className="instrument-range"
          type="range"
          min="0"
          max="100"
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
        />
        <p className="instrument-status">{copy.inspectHint}</p>
      </div>
    </div>
  );
}

function ContextInstrument() {
  const { instruments: copy } = useExperienceCopy();
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className={`instrument context-instrument ${open ? "is-active" : ""}`}>
      <div
        className="instrument-stage context-stage"
        id={id}
        aria-hidden="true"
      >
        <div className="context-thread" />
        <div className="context-sheet sheet-scene">
          <span className="sheet-heading">
            <span>01</span>
            {copy.overview}
            <i />
          </span>
          <img
            className="context-capture-photo"
            src={tracePhoto}
            alt=""
            loading="lazy"
          />
        </div>
        <div className="context-sheet sheet-history">
          <span className="sheet-heading">
            <span>03</span>
            {copy.history}
            <i />
          </span>
          <div className="context-history-images">
            <img src={tracePhoto} alt="" loading="lazy" />
            <svg viewBox="0 0 360 280">
              <TracePhoto />
            </svg>
          </div>
          <div className="context-history-line">
            <i />
            <i />
          </div>
        </div>
        <div className="context-sheet sheet-trace">
          <span className="sheet-heading">
            <span>02</span>
            {copy.trace}
            <i />
          </span>
          <svg viewBox="0 0 360 210">
            <TracePhoto />
          </svg>
          <span className="context-trace-id">SPUFO / A—01</span>
        </div>
        <span className="instrument-index">01 + 02 + 03</span>
      </div>
      <div className="instrument-controls">
        <button
          type="button"
          className="instrument-button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
        >
          <span>
            <Layers size={16} />
          </span>
          {open ? copy.closeContext : copy.context}
        </button>
        <p className="instrument-status" aria-live="polite">
          {open ? copy.contextOn : copy.contextOff}
        </p>
      </div>
    </div>
  );
}

const capabilities = [
  { path: "/spufo/ruler-recognition", Instrument: ReferenceInstrument },
  { path: "/spufo/quality-assessment", Instrument: LensInstrument },
  { path: "/spufo/export", Instrument: ContextInstrument },
];

export default function CapabilityInstruments() {
  const { capabilities: copy, instruments } = useExperienceCopy();
  return (
    <section
      className="capabilities-section section-wrap"
      id="capabilities"
      aria-labelledby="capabilities-heading"
    >
      <Reveal className="section-heading">
        <div>
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 id="capabilities-heading">{copy.title}</h2>
        </div>
        <p>{copy.description}</p>
      </Reveal>
      <div className="instruments-intro">
        <ScanLine size={16} aria-hidden="true" />
        <span>{instruments.illustration}</span>
        <span aria-hidden="true">01 — 03</span>
      </div>
      <div className="capability-grid">
        {capabilities.map(({ path, Instrument }, index) => {
          const card = copy.cards[index];
          return (
            <article
              className={`capability-card capability-card-${index}`}
              key={path}
              aria-labelledby={`capability-title-${index}`}
            >
              <div className="card-top">
                <span className="eyebrow">{card.label}</span>
                <span className="card-ordinal" aria-hidden="true">
                  0{index + 1}
                </span>
              </div>
              <Instrument />
              <h3 id={`capability-title-${index}`}>{card.title}</h3>
              <p>{card.body}</p>
              <Link
                className="card-detail"
                to={path}
                aria-label={`${card.detail}: ${card.title}`}
              >
                <span>{card.detail}</span>
                <ArrowUpRight size={19} aria-hidden="true" />
              </Link>
            </article>
          );
        })}
      </div>
      <p className="instruments-note">{instruments.demoNote}</p>
    </section>
  );
}
