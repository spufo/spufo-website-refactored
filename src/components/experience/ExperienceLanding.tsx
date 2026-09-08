import {
  ArrowUpRight,
  Check,
  Fingerprint,
  FolderOpen,
  Plus,
  ScanLine,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useExperienceCopy } from "./content";
import { ContactInvitation } from "./ExperienceFooter";
import Workflow from "./Workflow";
import ForensicHero from "./ForensicHero";
import { Reveal, Parallax } from "./Motion";
import Testimonial from "./Testimonial";

const capabilityIcons = [ScanLine, Fingerprint, FolderOpen];
const capabilityLinks = [
  "/spufo/ruler-recognition",
  "/spufo/quality-assessment",
  "/spufo/export",
];

export default function ExperienceLanding() {
  const copy = useExperienceCopy();
  return (
    <>
      <ForensicHero />
      <section className="collaboration-bar" aria-label={copy.partner.label}>
        <p>
          {copy.partner.label}
          <br />
          <strong>{copy.partner.name}</strong>
        </p>
        <img
          src="/assets/images/Logo_FOR_RGB-White.svg"
          alt={copy.partner.name}
          width="210"
          height="55"
        />
        <div className="collaboration-note">
          {copy.partner.note1}
          <br />
          {copy.partner.note2}
        </div>
      </section>
      <section
        className="platform-intro section-wrap"
        id="platform"
        aria-labelledby="platform-heading"
      >
        <Reveal className="intro-copy">
          <p className="eyebrow">{copy.platform.eyebrow}</p>
          <h2 id="platform-heading">
            {copy.platform.title}
            <br />
            <span className="muted">{copy.platform.accent}</span>
          </h2>
          <p className="intro-description">{copy.platform.description}</p>
          <Link className="underlined-link" to="/#capabilities">
            {copy.platform.link}
            <ArrowUpRight size={18} />
          </Link>
        </Reveal>
        <Parallax className="intro-device-wrap" distance={48}>
          <img
            className="intro-product"
            src="/assets/experience/spufo-devices.webp"
            alt={copy.platform.imageAlt}
            width="1200"
            height="900"
            loading="lazy"
          />
          <span className="device-caption">{copy.platform.caption}</span>
        </Parallax>
        <div className="platform-stats">
          {copy.platform.features.map((feature) => (
            <div key={feature.title}>
              <span className="stat-value">{feature.value}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>
      <Workflow />
      <Testimonial />
      <section
        className="capabilities-section section-wrap"
        id="capabilities"
        aria-labelledby="capabilities-heading"
      >
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow">{copy.capabilities.eyebrow}</p>
            <h2 id="capabilities-heading">{copy.capabilities.title}</h2>
          </div>
          <p>{copy.capabilities.description}</p>
        </Reveal>
        <div className="capability-grid">
          {copy.capabilities.cards.map((card, index) => {
            const Icon = capabilityIcons[index];
            return (
              <Link
                to={capabilityLinks[index]}
                className={`capability-card capability-card-${index}`}
                key={card.label}
              >
                <div className="card-top">
                  <span className="eyebrow">{card.label}</span>
                  <ArrowUpRight size={20} aria-hidden="true" />
                </div>
                <div className="capability-symbol" aria-hidden="true">
                  <Icon size={68} strokeWidth={0.85} />
                </div>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
                <span className="card-detail">{card.detail}</span>
              </Link>
            );
          })}
        </div>
      </section>
      <section
        className="field-section"
        id="built-for-you"
        aria-labelledby="field-heading"
      >
        <div className="field-photo">
          <img
            src="/assets/experience/field-capture.webp"
            alt={copy.field.imageAlt}
            width="1640"
            height="1093"
            loading="lazy"
          />
          <span className="photo-caption">{copy.field.caption}</span>
        </div>
        <Reveal className="field-copy">
          <p className="eyebrow">{copy.field.eyebrow}</p>
          <h2 id="field-heading">
            {copy.field.title}
            <br />
            <span className="muted">{copy.field.accent}</span>
          </h2>
          <p className="field-description">{copy.field.description}</p>
          <div className="field-points">
            {copy.field.points.map((point) => (
              <div key={point.title}>
                <Check size={18} aria-hidden="true" />
                <div>
                  <h3>{point.title}</h3>
                  <p>{point.body}</p>
                </div>
              </div>
            ))}
          </div>
          <Link className="underlined-link" to="/contact">
            {copy.field.link}
            <ArrowUpRight size={18} />
          </Link>
        </Reveal>
      </section>
      <section
        className="contactless-section section-wrap"
        id="contactless"
        aria-labelledby="contactless-heading"
      >
        <Reveal className="contactless-copy">
          <div className="contactless-label">
            <p className="eyebrow">{copy.contactless.eyebrow}</p>
            <span className="beta-label">{copy.contactless.badge}</span>
          </div>
          <h2 id="contactless-heading">{copy.contactless.title}</h2>
          <p>{copy.contactless.body}</p>
          <Link className="underlined-link" to="/contact?interest=contactless">
            {copy.contactless.link}
            <ArrowUpRight size={18} />
          </Link>
          <p className="beta-note">{copy.contactless.note}</p>
        </Reveal>
        <Parallax className="contactless-motion" distance={55}>
          <figure className="contactless-visual">
            <img
              src="/assets/experience/contactless-capture.jpg"
              alt={copy.contactless.imageAlt}
              width="922"
              height="1920"
              loading="lazy"
            />
            <figcaption>{copy.contactless.imageCaption}</figcaption>
            <span className="contactless-index" aria-hidden="true">
              01—10
            </span>
          </figure>
        </Parallax>
      </section>
      <section
        className="faq-section section-wrap"
        aria-labelledby="faq-heading"
      >
        <div>
          <p className="eyebrow">{copy.faq.eyebrow}</p>
          <h2 id="faq-heading">{copy.faq.title}</h2>
        </div>
        <div className="faq-list">
          {copy.faq.items.map((item) => (
            <details name="spufo-faq" key={item.question}>
              <summary>
                {item.question}
                <Plus size={20} aria-hidden="true" />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
      <ContactInvitation />
    </>
  );
}
