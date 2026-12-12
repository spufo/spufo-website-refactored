import { ArrowDown } from "lucide-react";
import { Link } from "react-router-dom";
import { DemoLink, SwissFlag } from "./Brand";
import { useExperienceCopy } from "./content";
import TraceGallery from "./TraceGallery";

export default function ForensicHero() {
  const { hero, partner } = useExperienceCopy();
  return (
    <section
      id="overview"
      tabIndex={-1}
      aria-labelledby="hero-heading"
      className="hero section-wrap"
    >
      <div className="hero-copy">
        <p className="eyebrow">
          <SwissFlag />
          {hero.eyebrow}
        </p>
        <h1 id="hero-heading">
          {hero.line1} <br />
          {hero.line2}
          <span className="period">.</span>
        </h1>
        <p className="hero-description">{hero.description}</p>
        <div className="hero-actions">
          <DemoLink />
          <Link className="text-link" to="#field">
            {hero.secondary}
            <ArrowDown size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
      <TraceGallery />
      <Link to="#partnership" className="collaboration">
        <img
          src="/assets/images/Logo_FOR_RGB.svg"
          width="94"
          height="52"
          alt=""
        />
        <span>
          {partner.label}
          <strong>{partner.name}</strong>
        </span>
      </Link>
    </section>
  );
}
