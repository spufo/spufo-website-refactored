import { ChevronLeft, ChevronRight, MoveHorizontal } from "lucide-react";
import { useId, useState, type CSSProperties } from "react";
import { useExperienceCopy } from "./content";
import "./comparison.css";

const sample = "/assets/experience/fingerprint.webp";

export default function PrintComparison() {
  const { comparison } = useExperienceCopy();
  const [split, setSplit] = useState(42);
  const titleId = useId();
  const labelId = useId();
  const descriptionId = useId();

  return (
    <section
      id="comparison"
      tabIndex={-1}
      className="print-review section-wrap"
      aria-labelledby={titleId}
    >
      <div className="comparison-heading">
        <div>
          <p className="eyebrow section-label" id={labelId}>
            {comparison.label}
          </p>
          <h3 id={titleId}>
            {comparison.title}
            <span className="period">.</span>
          </h3>
        </div>
        <span className="comparison-hint" aria-hidden="true">
          <MoveHorizontal size={20} /> {comparison.hint}
        </span>
      </div>
      <div
        className="print-split"
        style={{ "--split": split + "%" } as CSSProperties}
      >
        <img
          className="original-print"
          src={sample}
          width="1254"
          height="1254"
          alt=""
          loading="lazy"
        />
        <img
          className="adjusted-print"
          src={sample}
          width="1254"
          height="1254"
          alt=""
          loading="lazy"
        />
        <div className="comparison-labels" aria-hidden="true">
          <div>
            <span>{comparison.before}</span>
          </div>
          <div>
            <span>{comparison.after}</span>
          </div>
        </div>
        <div className="split-marker" aria-hidden="true">
          <span>
            <ChevronLeft size={18} />
            <ChevronRight size={18} />
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={split}
          aria-labelledby={titleId}
          aria-describedby={`${labelId} ${descriptionId}`}
          aria-valuetext={`${comparison.before} ${split}%, ${comparison.after} ${100 - split}%`}
          onChange={(event) => setSplit(event.target.valueAsNumber)}
        />
      </div>
      <p id={descriptionId} className="comparison-description">
        {comparison.description}
      </p>
    </section>
  );
}
