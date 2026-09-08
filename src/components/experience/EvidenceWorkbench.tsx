import { useState, type CSSProperties, type PointerEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  FileImage,
  FileText,
  Focus,
  Layers,
  Fingerprint,
  Minus,
  Plus,
} from "lucide-react";
import { useExperienceCopy } from "./content";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

const sheetPositions = [
  { x: "0%", y: "0%", rotate: -7, scale: 0.94 },
  { x: "0%", y: "0%", rotate: 0, scale: 1.04 },
  { x: "-25%", y: "0%", rotate: -5, scale: 0.82 },
  { x: "-29%", y: "-4%", rotate: -9, scale: 0.76 },
];

export default function EvidenceWorkbench({ active }: { active: number }) {
  const { workbench: copy } = useExperienceCopy();
  const reduced = usePrefersReducedMotion();
  const [guides, setGuides] = useState(true);
  const [comparison, setComparison] = useState(52);
  const [zoom, setZoom] = useState(2);
  const [includeOriginals, setIncludeOriginals] = useState(true);
  const transition = {
    duration: reduced ? 0 : 0.85,
    ease: [0.16, 1, 0.3, 1] as const,
  };

  function compareAtPointer(event: PointerEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    setComparison(
      Math.round(
        Math.min(
          100,
          Math.max(0, ((event.clientX - bounds.left) / bounds.width) * 100),
        ),
      ),
    );
  }

  return (
    <div className={`evidence-workbench workbench-step-${active}`}>
      <div className="workbench-topline">
        <span>
          <span className="workbench-status" />
          {copy.evidence}
        </span>
        <span>{copy.demo}</span>
        <Fingerprint size={14} aria-hidden="true" />
      </div>
      <div
        className="workbench-canvas"
        role="img"
        aria-label={`${copy.scene}: ${copy.stageNotes[active]}`}
      >
        <div className="workbench-grid" aria-hidden="true" />
        <span className="workbench-corner corner-tl" aria-hidden="true">
          +
        </span>
        <span className="workbench-corner corner-tr" aria-hidden="true">
          +
        </span>
        <div className="canvas-stage-label" aria-hidden="true">
          <span>0{active + 1}</span> / 04
        </div>
        <motion.div
          className="evidence-sheet"
          animate={sheetPositions[active]}
          transition={transition}
          aria-hidden="true"
        >
          <div className="sheet-header">
            <span>SPUFO / 01</span>
            <span>+</span>
          </div>
          <div
            className="trace-window"
            onPointerDown={(event) => {
              if (active !== 1) return;
              event.preventDefault();
              event.currentTarget.setPointerCapture(event.pointerId);
              compareAtPointer(event);
            }}
            onPointerMove={(event) => {
              if (
                active === 1 &&
                event.currentTarget.hasPointerCapture(event.pointerId)
              )
                compareAtPointer(event);
            }}
            onPointerUp={(event) => {
              if (event.currentTarget.hasPointerCapture(event.pointerId))
                event.currentTarget.releasePointerCapture(event.pointerId);
            }}
          >
            <div className="trace-image trace-original" />
            <div
              className="trace-image trace-prepared"
              style={{
                clipPath: `inset(0 ${active === 0 ? 100 : active === 1 ? 100 - comparison : 0}% 0 0)`,
              }}
            />
            {active === 1 && (
              <div
                className="compare-divider"
                style={{ left: `${comparison}%` }}
              >
                <span>↔</span>
              </div>
            )}
            {active === 0 && guides && (
              <div className="capture-guides">
                <i />
                <i />
                <i />
                <i />
                <div className="capture-scan" />
              </div>
            )}
            {active === 2 && (
              <div className="inspection-target">
                <Plus size={20} />
              </div>
            )}
          </div>
          <div className="sheet-footer">
            <span>{active === 0 ? copy.original : copy.prepared}</span>
            <span>SP / 01</span>
          </div>
        </motion.div>

        <AnimatePresence mode="wait" initial={false}>
          {active === 0 && (
            <motion.div
              key="capture"
              className="capture-callout"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={transition}
              aria-hidden="true"
            >
              <Focus size={22} />
              <span>{copy.guides}</span>
              <span className="callout-line" />
            </motion.div>
          )}
          {active === 1 && (
            <motion.div
              key="compare"
              className="comparison-labels"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={transition}
              aria-hidden="true"
            >
              <span>{copy.prepared}</span>
              <span>{copy.original}</span>
            </motion.div>
          )}
          {active === 2 && (
            <motion.div
              key="inspect"
              className="inspection-window"
              initial={{ opacity: 0, scale: 0.7, x: 30 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={transition}
              aria-hidden="true"
            >
              <div
                className="inspection-image"
                style={{ "--inspection-zoom": zoom } as CSSProperties}
              />
              <span className="inspection-crosshair">+</span>
              <span className="inspection-magnification">
                {zoom.toFixed(1)}×
              </span>
              <span className="inspection-caption">{copy.inspect}</span>
            </motion.div>
          )}
          {active === 3 && (
            <motion.div
              key="package"
              className="export-manifest"
              initial={{ opacity: 0, y: 35, rotate: 4 }}
              animate={{ opacity: 1, y: 0, rotate: 3 }}
              exit={{ opacity: 0 }}
              transition={transition}
              aria-hidden="true"
            >
              <div className="manifest-head">
                <Layers size={19} />
                <span>{copy.bundle}</span>
              </div>
              <div className="manifest-file">
                <FileText size={21} />
                <span>
                  {copy.report}
                  <small>PDF</small>
                </span>
                <Check size={15} />
              </div>
              <div className="manifest-file">
                <FileImage size={21} />
                <span>
                  {copy.images}
                  <small>JPEG / TIFF</small>
                </span>
                <Check size={15} />
              </div>
              <AnimatePresence initial={false}>
                {includeOriginals && (
                  <motion.div
                    className="manifest-file original-file"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: reduced ? 0 : 0.25 }}
                  >
                    <FileImage size={21} />
                    <span>
                      {copy.originals}
                      <small>+ {copy.original}</small>
                    </span>
                    <Check size={15} />
                  </motion.div>
                )}
              </AnimatePresence>
              <div className="manifest-footer">
                0{includeOriginals ? 3 : 2} / {copy.selected}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div className="original-preserved" aria-hidden="true">
          <span className="original-thumbnail" />
          <span>
            {copy.original}
            <small>{copy.preservation}</small>
          </span>
          <Check size={14} />
        </div>
      </div>
      <div className="workbench-control">
        {active === 0 && (
          <>
            <p>{copy.guides}</p>
            <button
              className="workbench-toggle"
              type="button"
              aria-pressed={guides}
              onClick={() => setGuides(!guides)}
            >
              <Focus size={17} />
              {guides ? copy.hideGuides : copy.showGuides}
            </button>
          </>
        )}
        {active === 1 && (
          <>
            <label htmlFor="trace-comparison">
              {copy.compare}
              <span>{copy.compareHint}</span>
            </label>
            <input
              id="trace-comparison"
              aria-label={copy.compareLabel}
              type="range"
              min="0"
              max="100"
              value={comparison}
              onChange={(event) => setComparison(Number(event.target.value))}
            />
          </>
        )}
        {active === 2 && (
          <>
            <label htmlFor="trace-magnification">
              {copy.zoom}
              <span>{copy.inspectHint}</span>
            </label>
            <div className="zoom-control">
              <Minus size={14} aria-hidden="true" />
              <input
                id="trace-magnification"
                aria-label={copy.inspectLabel}
                type="range"
                min="1.5"
                max="3"
                step="0.1"
                value={zoom}
                onChange={(event) => setZoom(Number(event.target.value))}
              />
              <Plus size={14} aria-hidden="true" />
              <output htmlFor="trace-magnification">{zoom.toFixed(1)}×</output>
            </div>
          </>
        )}
        {active === 3 && (
          <>
            <p>{copy.packageHint}</p>
            <label className="originals-option">
              <input
                type="checkbox"
                checked={includeOriginals}
                onChange={(event) => setIncludeOriginals(event.target.checked)}
              />
              <span>{copy.includeOriginals}</span>
            </label>
          </>
        )}
      </div>
      <p className="workbench-disclosure">{copy.illustrationNote}</p>
    </div>
  );
}
