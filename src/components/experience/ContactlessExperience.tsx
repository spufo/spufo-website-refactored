import { useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Layers,
  RotateCcw,
  Scan,
  MoveUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useExperienceCopy } from "./content";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";
import { Reveal } from "./Motion";

// Viewboxes show four regions of the existing product screenshot. These are presentation crops, not detection results.
const regions = [
  { viewBox: "365 325 180 155", x: "44%", y: "17%", rotation: -8 },
  { viewBox: "164 427 225 195", x: "39%", y: "30%", rotation: -3 },
  { viewBox: "213 702 205 180", x: "41%", y: "47%", rotation: 3 },
  { viewBox: "407 989 190 170", x: "47%", y: "66%", rotation: 8 },
];
const source = "/assets/experience/contactless-capture.jpg";
type Phase = 0 | 1 | 2;

function FingerCrop({ viewBox }: { viewBox: string }) {
  return (
    <svg
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <image href={source} width="922" height="1920" />
    </svg>
  );
}

export default function ContactlessExperience() {
  const { contactless, contactlessExperience: copy } = useExperienceCopy();
  const reduced = usePrefersReducedMotion();
  const [phase, setPhase] = useState<Phase>(0);
  const [selected, setSelected] = useState(0);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const transition = {
    duration: reduced ? 0 : 0.9,
    ease: [0.16, 1, 0.3, 1] as const,
  };

  function inspect(index: number) {
    setSelected(index);
    setPhase(2);
  }

  return (
    <section
      className="contactless-experience"
      id="contactless"
      aria-labelledby="contactless-heading"
    >
      <Reveal className="contactless-heading-row">
        <div>
          <div className="contactless-kicker">
            <p className="eyebrow">{copy.eyebrow}</p>
            <span className="contactless-beta">{contactless.badge}</span>
          </div>
          <h2 id="contactless-heading">{copy.title}</h2>
        </div>
        <p>{copy.description}</p>
      </Reveal>

      <div className={`contactless-story phase-${phase}`}>
        <div className="contactless-scene" aria-label={copy.stepLabel}>
          <div className="contactless-action-row">
            <button
              className="contactless-main-action"
              type="button"
              onClick={() => setPhase(phase === 0 ? 1 : 0)}
            >
              <span className="contactless-action-icon">
                {phase === 0 ? <Layers size={23} /> : <RotateCcw size={22} />}
              </span>
              <span>{phase === 0 ? copy.open : copy.replay}</span>
            </button>
            {phase === 2 && (
              <button
                className="contactless-back"
                type="button"
                onClick={() => {
                  cardRefs.current[selected]?.focus();
                  setPhase(1);
                }}
              >
                <ArrowLeft size={15} />
                {copy.back}
              </button>
            )}
          </div>
          <div className="contactless-artwork">
            <div className="contactless-orbit orbit-one" aria-hidden="true" />
            <div className="contactless-orbit orbit-two" aria-hidden="true" />
            <div className="contactless-scene-top">
              <span>{copy.sample}</span>
              <span>SPUFO / 04</span>
            </div>
            <motion.div
              className="contactless-large-number"
              aria-hidden="true"
              animate={{
                opacity: phase === 0 ? 1 : 0.16,
                x: phase === 0 ? "0%" : "-5%",
              }}
              transition={transition}
            >
              04
            </motion.div>

            <motion.div
              layout
              className="contactless-source"
              initial={false}
              animate={{ rotate: phase === 0 ? -7 : -3 }}
              transition={transition}
            >
              <div className="contactless-source-header">
                <Scan size={14} />
                <span>SPUFO</span>
                <span>+</span>
              </div>
              <svg
                viewBox="0 220 922 1020"
                preserveAspectRatio="xMidYMid slice"
                role="img"
                aria-label={contactless.imageAlt}
              >
                <image href={source} width="922" height="1920" />
              </svg>
              <span className="contactless-source-footer">
                {copy.frame} / 04
              </span>
            </motion.div>

            {regions.map((region, index) => {
              const position = index < selected ? index : index - 1;
              return (
                <motion.button
                  layout
                  initial={false}
                  key={region.viewBox}
                  ref={(node) => {
                    cardRefs.current[index] = node;
                  }}
                  className={`contactless-finger-card ${phase === 2 && selected === index ? "is-selected" : ""}`}
                  style={
                    {
                      "--finger-index": index,
                      "--finger-column": index % 2,
                      "--finger-row": Math.floor(index / 2),
                      "--review-position": position,
                      "--source-x": region.x,
                      "--source-y": region.y,
                    } as CSSProperties
                  }
                  animate={{
                    opacity: phase === 0 ? 0 : 1,
                    rotate:
                      phase === 0
                        ? -7
                        : phase === 1
                          ? region.rotation
                          : selected === index
                            ? -3
                            : 0,
                  }}
                  transition={transition}
                  type="button"
                  disabled={phase === 0}
                  tabIndex={phase === 0 ? -1 : 0}
                  aria-hidden={phase === 0}
                  aria-label={`${copy.inspect} 0${index + 1}`}
                  aria-pressed={phase === 2 && selected === index}
                  onClick={() => inspect(index)}
                >
                  <span className="finger-card-top">
                    <span>0{index + 1}</span>
                    <MoveUpRight size={17} aria-hidden="true" />
                  </span>
                  <span className="finger-card-image">
                    <FingerCrop viewBox={region.viewBox} />
                  </span>
                  <span className="finger-card-bottom">
                    {copy.image} 0{index + 1}
                    <span>+</span>
                  </span>
                </motion.button>
              );
            })}

            <AnimatePresence initial={false}>
              {phase === 0 && (
                <motion.div
                  key="frame-label"
                  className="contactless-frame-note"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  transition={{ duration: reduced ? 0 : 0.35 }}
                >
                  <span className="frame-note-line" />
                  <span>01—04</span>
                  <p>{copy.stages[0].title}</p>
                </motion.div>
              )}
              {phase === 1 && (
                <motion.p
                  key="choose"
                  className="contactless-choice-hint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduced ? 0 : 0.4 }}
                >
                  {copy.choose}
                  <ArrowUpRight size={16} />
                </motion.p>
              )}
              {phase === 2 && (
                <motion.div
                  key="review-label"
                  className="contactless-review-note"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduced ? 0 : 0.45 }}
                >
                  <span className="eyebrow">
                    {copy.detail} / 0{selected + 1}
                  </span>
                  <h3>{copy.stages[2].title}</h3>
                  <p>{copy.original}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        <div className="contactless-controls">
          <div
            className="contactless-current-stage"
            aria-live="polite"
            aria-atomic="true"
          >
            <span className="eyebrow">
              0{phase + 1} / {copy.status}
            </span>
            <p>{copy.stages[phase].body}</p>
          </div>
        </div>
        <ol className="contactless-stage-track" aria-label={copy.stepLabel}>
          {[copy.frame, copy.separate, copy.review].map((label, index) => (
            <li key={label} aria-current={index === phase ? "step" : undefined}>
              <span>0{index + 1}</span>
              {label}
            </li>
          ))}
        </ol>
        <p className="contactless-presentation-note">{copy.note}</p>
      </div>

      <div className="contactless-sequence">
        <div className="contactless-sequence-heading">
          <span className="eyebrow">{copy.sequence}</span>
          <p>{contactless.title}</p>
        </div>
        <ol>
          {copy.groups.map((group, index) => (
            <li key={group}>
              <span className="sequence-count">
                {index % 2 === 0 ? "4" : "1"}
              </span>
              <span>{group}</span>
              {index !== 3 && <ArrowUpRight size={17} aria-hidden="true" />}
            </li>
          ))}
        </ol>
      </div>
      <div className="contactless-section-footer">
        <p>{contactless.note}</p>
        <Link className="underlined-link" to="/contact?interest=contactless">
          {contactless.link}
          <ArrowUpRight size={18} />
        </Link>
      </div>
    </section>
  );
}
