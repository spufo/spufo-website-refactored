import { ArrowLeft, ArrowRight, Plus } from "lucide-react";
import { useId, useState } from "react";
import { useExperienceCopy } from "./content";
import useTraceSwipe from "./useTraceSwipe";

// Both the print and the loupe use the same square coordinate system.
const plateSize = 600;
const printSize = 570;
const lens = { x: 476, y: 458, radius: 105, zoom: 3 };
const details = ["center", "upper", "lower"] as const;
type Detail = (typeof details)[number];

const traces = [
  {
    name: "fingerprint",
    points: { center: [298, 302], upper: [397, 144], lower: [160, 421] },
  },
  {
    name: "footprint",
    points: { center: [315, 239], upper: [414, 120], lower: [141, 429] },
  },
  {
    name: "palm",
    points: { center: [238, 327], upper: [269, 149], lower: [189, 461] },
  },
] as const;

function DetailLens({
  src,
  point,
}: {
  src: string;
  point: readonly [number, number];
}) {
  const clipId = useId();
  const [x, y] = point;
  const radius = lens.radius / lens.zoom;
  const connector = `M${x} ${y} L${lens.x} ${lens.y}`;
  return (
    <svg
      className="trace-plate"
      viewBox={`0 0 ${plateSize} ${plateSize}`}
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>
          <circle r={lens.radius} />
        </clipPath>
      </defs>
      <path
        className="plate-corners"
        d="M4 30V4H30 M570 4H596V30 M596 570V596H570 M30 596H4V570"
        fill="none"
      />
      <g fill="none" stroke="var(--paper)" strokeWidth="5">
        <path d={connector} />
        <circle cx={x} cy={y} r={radius} />
      </g>
      <g fill="none" stroke="var(--accent)" strokeWidth="3">
        <path d={connector} />
        <circle cx={x} cy={y} r={radius} />
      </g>
      <circle
        cx={x}
        cy={y}
        r="5"
        stroke="white"
        strokeWidth="2"
        fill="var(--accent)"
      />
      <g transform={`translate(${lens.x} ${lens.y})`}>
        <circle
          r={lens.radius + 9}
          fill="var(--paper)"
          stroke="var(--ink)"
          strokeWidth="1"
        />
        <circle
          r={lens.radius + 5}
          stroke="var(--ink)"
          fill="none"
          strokeDasharray="1 5"
        />
        <g clipPath={`url(#${clipId})`}>
          <circle
            className="loupe-glass"
            r={lens.radius}
            fill="var(--accent)"
          />
          <image
            href={src}
            width={printSize}
            height={printSize}
            className="loupe-detail"
            transform={`scale(${lens.zoom}) translate(${-x} ${-y})`}
          />
        </g>
        <g transform={`translate(0 ${lens.radius})`}>
          <rect
            x="-31"
            y="-16"
            width="62"
            height="32"
            rx="16"
            fill="var(--ink)"
            stroke="var(--paper)"
            strokeWidth="2"
          />
          <text x="0" y="7" fill="white" textAnchor="middle">
            {lens.zoom}×
          </text>
        </g>
      </g>
    </svg>
  );
}

export default function TraceGallery() {
  const { gallery } = useExperienceCopy();
  const [index, setIndex] = useState(0);
  const [detail, setDetail] = useState<Detail>("center");
  const swipe = useTraceSwipe(move);
  const { name: trace, points } = traces[index];

  function move(direction: number) {
    setIndex(
      (current) => (current + direction + traces.length) % traces.length,
    );
    setDetail("center");
  }

  return (
    <figure
      className="trace-gallery"
      aria-label={gallery.label}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") move(-1);
        if (event.key === "ArrowRight") move(1);
      }}
    >
      <div className="trace-stage" {...swipe}>
        {traces.map(({ name }, i) => (
          <img
            key={name}
            className={i === index ? "trace-image is-current" : "trace-image"}
            loading={i === 0 ? "eager" : "lazy"}
            src={`/assets/experience/${name}.webp`}
            alt=""
            width="1254"
            height="1254"
            style={{ width: `${(printSize / plateSize) * 100}%` }}
            draggable="false"
          />
        ))}
        <DetailLens
          key={trace}
          src={`/assets/experience/${trace}.webp`}
          point={points[detail]}
        />
        {details.map((position) => {
          const [x, y] = points[position];
          return (
            <button
              key={position}
              className="detail-point"
              type="button"
              aria-label={`${gallery.inspect[position]} · ${gallery[trace]}`}
              aria-pressed={detail === position}
              style={{
                left: `${(x / plateSize) * 100}%`,
                top: `${(y / plateSize) * 100}%`,
              }}
              onClick={() => setDetail(position)}
            >
              <Plus aria-hidden="true" size={17} />
            </button>
          );
        })}
      </div>
      <figcaption className="trace-caption">
        <span aria-live="polite" aria-atomic="true" className="trace-label">
          <span className="figure-number">
            Fig. {String(index + 1).padStart(2, "0")}
          </span>
          <span className="label-rule" aria-hidden="true" />
          {gallery[trace]}
        </span>
        <div className="trace-controls">
          <button
            className="circle-button"
            aria-label={gallery.previous}
            onClick={() => move(-1)}
          >
            <ArrowLeft size={19} />
          </button>
          <button
            className="circle-button"
            aria-label={gallery.next}
            onClick={() => move(1)}
          >
            <ArrowRight size={19} />
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
