import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
} from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";
import { capabilityRoutes, useExperienceCopy } from "./content";
import EvidenceWorkbench from "./EvidenceWorkbench";

export default function Workflow() {
  const { workflow, workbench } = useExperienceCopy();
  const [active, setActive] = useState(0);
  const reducedMotion = usePrefersReducedMotion();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const step = workflow.steps[active];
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
          <h2 id="workflow-heading">{workbench.title}</h2>
        </div>
        <p className="workflow-heading-note">{workbench.description}</p>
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
            {active === index && (
              <motion.span
                className="workflow-tab-indicator"
                layoutId="workflow-progress"
                transition={{
                  duration: reducedMotion ? 0 : 0.5,
                  ease: [0.16, 1, 0.3, 1],
                }}
              />
            )}
          </button>
        ))}
      </div>
      <div
        className="workflow-panel"
        id="workflow-panel"
        role="tabpanel"
        tabIndex={0}
        aria-labelledby={`workflow-tab-${active}`}
      >
        <EvidenceWorkbench active={active} />
        <div className="workflow-copy">
          <motion.div
            className="workflow-narrative"
            key={active}
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.5 }}
          >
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
          </motion.div>
          <div className="workflow-step-nav">
            {active > 0 && (
              <button
                type="button"
                aria-label={workbench.back}
                onClick={() => {
                  if (active === 1) tabRefs.current[0]?.focus();
                  setActive(active - 1);
                }}
              >
                <ArrowLeft size={17} />
              </button>
            )}
            <button type="button" onClick={() => setActive((active + 1) % 4)}>
              {active === 3 ? workbench.reset : workbench.next}
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
