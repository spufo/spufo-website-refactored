import {
  ArrowUpRight,
  Cable,
  Files,
  FolderOpen,
  LockKeyhole,
  Plus,
  Smartphone,
  WifiOff,
  type LucideIcon,
} from "lucide-react";
import { Link } from "react-router-dom";
import { siteLinks } from "../../siteLinks";
import { DemoLink } from "./Brand";
import CaseFolder from "./CaseFolder";
import Equipment from "./Equipment";
import { useExperienceCopy } from "./content";
import ForensicHero from "./ForensicHero";
import FieldScene from "./FieldScene";

function Feature({
  Icon,
  item,
}: {
  Icon: LucideIcon;
  item: { title: string; body: string };
}) {
  return (
    <li>
      <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
      <div>
        <h3>{item.title}</h3>
        <p>{item.body}</p>
      </div>
    </li>
  );
}

function Security() {
  const { nav, security, footer } = useExperienceCopy();
  return (
    <section
      id="security"
      tabIndex={-1}
      aria-labelledby="security-heading"
      className="security section-wrap"
    >
      <div>
        <p className="eyebrow section-label">{nav.security}</p>
        <h2 id="security-heading">
          {security.title}
          <span className="period">.</span>
        </h2>
      </div>
      <ul className="feature-list">
        <Feature Icon={WifiOff} item={security.offline} />
        <Feature Icon={Smartphone} item={security.local} />
        <Feature Icon={LockKeyhole} item={security.access} />
      </ul>
      <Link to={siteLinks.spufo.appPrivacy} className="underlined-link">
        {footer.appPrivacy} <ArrowUpRight size={17} aria-hidden="true" />
      </Link>
    </section>
  );
}

function Integrations() {
  const { nav, handover } = useExperienceCopy();
  return (
    <section
      id="integrations"
      tabIndex={-1}
      aria-labelledby="handover-heading"
      className="handover"
    >
      <div className="feature-spread section-wrap">
        <div className="feature-copy">
          <p className="eyebrow section-label">{nav.integrations}</p>
          <h2 id="handover-heading">
            {handover.title}
            <span className="period">.</span>
          </h2>
          <ul className="feature-list">
            <Feature Icon={FolderOpen} item={handover.organize} />
            <Feature Icon={Files} item={handover.export} />
            <Feature Icon={Cable} item={handover.connect} />
          </ul>
          <Link to="/contact?interest=integration" className="underlined-link">
            {handover.link} <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <CaseFolder />
      </div>
    </section>
  );
}

function Partnership() {
  const { nav, partnership, testimonial } = useExperienceCopy();
  return (
    <section
      id="partnership"
      tabIndex={-1}
      aria-labelledby="partner-heading"
      className="partnership section-wrap"
    >
      <div>
        <p className="eyebrow section-label">{nav.partnership}</p>
        <h2 id="partner-heading">
          {partnership.title}
          <span className="period">.</span>
        </h2>
        <Link to="/about" viewTransition className="underlined-link">
          {partnership.link} <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
      <figure className="testimonial">
        <span aria-hidden="true" className="quote-mark">
          “
        </span>
        <blockquote>{testimonial.quote}</blockquote>
        <figcaption>
          <strong>{testimonial.author}</strong>
          {testimonial.role}
        </figcaption>
      </figure>
    </section>
  );
}

function Questions() {
  const { nav, faq, footer } = useExperienceCopy();
  return (
    <section
      id="faq"
      tabIndex={-1}
      aria-labelledby="faq-heading"
      className="faq-section section-wrap"
    >
      <div>
        <p className="eyebrow section-label">{nav.faq}</p>
        <h2 id="faq-heading">
          {faq.title}
          <span className="period">.</span>
        </h2>
      </div>
      <div className="faq-list">
        {faq.items.map((item) => (
          <details name="spufo-faq" key={item.question}>
            <summary>
              {item.question}
              <Plus size={22} strokeWidth={1.5} aria-hidden="true" />
            </summary>
            <p>
              {item.answer}
              {item.privacy && (
                <Link
                  className="underlined-link"
                  to={siteLinks.spufo.appPrivacy}
                >
                  {footer.appPrivacy}{" "}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              )}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

export default function ExperienceLanding() {
  const { cta, nav } = useExperienceCopy();
  return (
    <>
      <ForensicHero />
      <section id="field" tabIndex={-1} aria-label={nav.field}>
        <Equipment />
        <FieldScene />
      </section>
      <Security />
      <Integrations />
      <Partnership />
      <Questions />
      <section className="contact-invitation">
        <div className="section-wrap">
          <p className="eyebrow section-label">{cta.label}</p>
          <h2>
            {cta.title}
            <span className="period">.</span>
          </h2>
          <p>{cta.body}</p>
          <DemoLink />
        </div>
      </section>
    </>
  );
}
