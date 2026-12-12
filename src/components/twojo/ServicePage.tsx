import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useTwojoCopy } from "./content";
import type { Service } from "./routes";
import ServiceGraphic from "./ServiceGraphic";
import ContactPage from "../experience/ContactPage";

export default function ServicePage({ service }: { service: Service }) {
  const copy = useTwojoCopy();
  const item = copy[service];
  return (
    <>
      <section
        className="studio-intro section-wrap"
        aria-labelledby="service-heading"
      >
        <div>
          <Link to="/twojo#solutions" className="back-link">
            <ArrowLeft size={17} />
            {copy.back}
          </Link>
          <h1 id="service-heading" className="studio-title">
            {item.title}
          </h1>
          <p className="hero-description">{item.description}</p>
          <Link className="button button-accent" to="#contact">
            {copy.hero.cta}
            <ArrowUpRight size={18} />
          </Link>
        </div>
        <ServiceGraphic service={service} />
      </section>
      <section className="studio-band" aria-labelledby="details-heading">
        <div className="section-wrap">
          <h2 id="details-heading" className="eyebrow section-label">
            {copy.details}
          </h2>
          <ul className="studio-columns">
            {item.features.map(({ title, body }, index) => (
              <li key={title}>
                <span className="studio-number">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ContactPage enquiry={copy.project} embedded />
    </>
  );
}
