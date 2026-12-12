import { useState } from "react";
import { useExperienceCopy } from "./content";
import PrintComparison from "./PrintComparison";

// Marker coordinates are in the scene illustration's 640 × 510 viewBox.
const markers = [
  { id: "fingerprint", number: "01", x: 176, y: 174 },
  { id: "footprint", number: "02", x: 468, y: 358 },
  { id: "palm", number: "03", x: 293, y: 267 },
] as const;

const exampleFingerprintScore = 84;

export default function FieldScene() {
  const { nav, field, gallery } = useExperienceCopy();
  const [selected, setSelected] =
    useState<(typeof markers)[number]["id"]>("fingerprint");
  return (
    <section aria-labelledby="field-heading" className="field-story">
      <div className="feature-spread section-wrap">
        <div className="feature-copy">
          <p className="eyebrow section-label">{nav.field}</p>
          <h2 id="field-heading">
            {field.title}
            <span className="period">.</span>
          </h2>
        </div>
        <figure className="scene" aria-label={field.scene}>
          <div className="scene-map">
            <img
              src="/assets/experience/scene.svg"
              width="640"
              height="510"
              alt=""
              loading="lazy"
            />
            {markers.map((marker) => (
              <button
                key={marker.id}
                className="scene-marker"
                style={{
                  left: (marker.x / 640) * 100 + "%",
                  top: (marker.y / 510) * 100 + "%",
                }}
                type="button"
                aria-label={`${marker.number} · ${gallery[marker.id]}`}
                aria-pressed={marker.id === selected}
                onClick={() => setSelected(marker.id)}
              >
                <span>{marker.number}</span>
              </button>
            ))}
          </div>
          <figcaption aria-live="polite" aria-atomic="true">
            {markers.map(({ id, number }) => (
              <div
                key={id}
                className="scene-note"
                aria-hidden={selected !== id}
              >
                <img
                  src={`/assets/experience/${id}.webp`}
                  width="64"
                  height="64"
                  alt=""
                  loading="lazy"
                />
                <div>
                  <p className="eyebrow">
                    {field.scene} · {number}
                  </p>
                  <strong>{gallery[id]}</strong>
                  <p>{field[id].location}</p>
                </div>
                {id === "fingerprint" && (
                  <div
                    className="fingerprint-score"
                    role="meter"
                    aria-label={field.fingerprint.quality}
                    aria-valuenow={exampleFingerprintScore}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <span>{field.fingerprint.quality}</span>
                    <span className="score-value">
                      {exampleFingerprintScore}
                      <small> / 100</small>
                    </span>
                    <span className="score-scale">
                      <span style={{ width: exampleFingerprintScore + "%" }} />
                    </span>
                  </div>
                )}
              </div>
            ))}
          </figcaption>
        </figure>
        <ol className="feature-list">
          {markers.map(({ id, number }) => (
            <li key={id}>
              <span className="scene-number" aria-hidden="true">
                {number}
              </span>
              <div>
                <h3>{field[id].title}</h3>
                <p>{field[id].body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <PrintComparison />
    </section>
  );
}
