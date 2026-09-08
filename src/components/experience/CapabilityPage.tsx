import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { useExperienceCopy } from "./content";
import { ContactInvitation } from "./ExperienceFooter";

export type Capability =
  "capture" | "editing" | "quality" | "ruler" | "export" | "field";

export default function CapabilityPage({
  capability,
}: {
  capability: Capability;
}) {
  const copy = useExperienceCopy();
  const detail = copy.detail[capability];
  const usesDeviceImage = capability === "editing" || capability === "export";
  return (
    <>
      <section className="detail-hero section-wrap">
        <Link className="back-link" to="/#capabilities">
          <ArrowLeft size={16} />
          {copy.detail.back}
        </Link>
        <p className="eyebrow">{copy.detail.eyebrow}</p>
        <h1>{detail.title}</h1>
        <p className="detail-description">{detail.intro}</p>
      </section>
      <section className="detail-body section-wrap">
        <div
          className={`detail-image ${usesDeviceImage ? "detail-image-devices" : ""}`}
        >
          <img
            src={
              usesDeviceImage
                ? "/assets/images/MoreMockup.png"
                : "/assets/experience/field-capture.webp"
            }
            alt={usesDeviceImage ? copy.platform.imageAlt : copy.field.imageAlt}
            width={usesDeviceImage ? 800 : 1640}
            height={usesDeviceImage ? 800 : 1093}
            loading="lazy"
          />
          <span className="detail-image-label">
            <Check size={14} />
            SPUFO / {copy.detail.eyebrow}
          </span>
        </div>
        <div className="detail-sections">
          {detail.sections.map((section, index) => (
            <article key={section.title}>
              <span className="eyebrow">0{index + 1}</span>
              <h2>{section.title}</h2>
              <p>{section.body}</p>
            </article>
          ))}
        </div>
      </section>
      <div className="detail-next section-wrap">
        <span className="eyebrow">{copy.detail.next}</span>
        <Link
          to={
            capability === "export"
              ? "/spufo/evidence-collection"
              : "/spufo/export"
          }
        >
          {capability === "export"
            ? copy.workflow.steps[0].label
            : copy.workflow.steps[3].label}
          <ArrowUpRight size={30} />
        </Link>
      </div>
      <ContactInvitation />
    </>
  );
}
