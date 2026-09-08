import {
  ArrowUpRight,
  Check,
  ChevronRight,
  Focus,
  ScanLine,
  SlidersHorizontal,
  Upload,
} from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";
import { capabilityRoutes, useExperienceCopy } from "./content";

const icons = [ScanLine, SlidersHorizontal, Focus, Upload];

export default function Workflow() {
  const { workflow, platform } = useExperienceCopy();
  const [active, setActive] = useState(0);
  const reducedMotion = usePrefersReducedMotion();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const step = workflow.steps[active];
  const Icon = icons[active];
  function handleKeys(event: KeyboardEvent<HTMLButtonElement>) {
    let next = active;
    if (event.key === "ArrowRight") next = (active + 1) % workflow.steps.length;
    else if (event.key === "ArrowLeft")
      next = (active - 1 + workflow.steps.length) % workflow.steps.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = workflow.steps.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  }
  return (
    <section
      className="workflow-section section-wrap"
      id="workflow"
      aria-labelledby="workflow-heading"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">{workflow.eyebrow}</p>
          <h2 id="workflow-heading">{workflow.title}</h2>
        </div>
        <p>{workflow.description}</p>
      </div>
      <div
        className="workflow-tabs"
        role="tablist"
        aria-label={workflow.tabLabel}
      >
        {workflow.steps.map((item, index) => (
          <button
            key={item.label}
            ref={(node) => {
              tabRefs.current[index] = node;
            }}
            id={`workflow-tab-${index}`}
            role="tab"
            aria-selected={active === index}
            aria-controls="workflow-panel"
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={handleKeys}
          >
            <span className="tab-number">0{index + 1}</span>
            {item.label}
            <ChevronRight size={17} aria-hidden="true" />
          </button>
        ))}
      </div>
      <motion.div
        key={active}
        initial={reducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reducedMotion ? 0 : 0.45,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="workflow-panel"
        id="workflow-panel"
        role="tabpanel"
        tabIndex={0}
        aria-labelledby={`workflow-tab-${active}`}
      >
        <div className={`workflow-visual workflow-visual-${active}`}>
          <img
            src={
              active === 0 || active === 2
                ? "/assets/experience/field-capture.webp"
                : "/assets/images/MoreMockup.png"
            }
            alt={
              active === 0 || active === 2
                ? workflow.imageAlt
                : platform.imageAlt
            }
            width={active === 0 || active === 2 ? 1640 : 800}
            height={active === 0 || active === 2 ? 1093 : 800}
            loading="lazy"
          />
          <div className="workflow-badge">
            <Icon size={17} />
            <span>{step.badge}</span>
          </div>
          <span className="image-index">0{active + 1} / 04</span>
        </div>
        <div className="workflow-copy">
          <p className="eyebrow">
            {workflow.step} 0{active + 1}
          </p>
          <h3>{step.title}</h3>
          <p>{step.body}</p>
          <ul>
            {step.points.map((point) => (
              <li key={point}>
                <Check size={15} aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
          <Link className="underlined-link" to={capabilityRoutes[active]}>
            {step.detail}
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
