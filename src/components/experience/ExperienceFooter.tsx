import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useExperienceCopy } from "./content";

export function ContactInvitation() {
  const { cta } = useExperienceCopy();
  return (
    <section className="contact-invitation section-wrap">
      <p className="eyebrow">
        <span className="status-dot" />
        {cta.eyebrow}
      </p>
      <div className="invitation-grid">
        <h2>{cta.title}</h2>
        <div>
          <p>{cta.body}</p>
          <Link className="button button-orange" to="/contact">
            {cta.button}
            <ArrowUpRight size={19} />
          </Link>
        </div>
      </div>
      <p className="invitation-note">{cta.note}</p>
    </section>
  );
}

export default function ExperienceFooter() {
  const { footer } = useExperienceCopy();
  return (
    <footer className="experience-footer">
      <div className="footer-top">
        <div>
          <Link className="brand footer-brand" to="/">
            spufo<span className="brand-period">.</span>
          </Link>
          <p>{footer.tagline}</p>
        </div>
        <div className="footer-links">
          <p className="eyebrow">{footer.product}</p>
          <Link to="/#platform">{footer.platform}</Link>
          <Link to="/#workflow">{footer.workflow}</Link>
          <Link to="/#contactless">{footer.contactless}</Link>
        </div>
        <div className="footer-links">
          <p className="eyebrow">{footer.company}</p>
          <Link to="/twojo">{footer.about}</Link>
          <Link to="/contact">{footer.contact}</Link>
          <a href="mailto:contact@spufo.ch">
            contact@spufo.ch <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} {footer.rights}
        </p>
        <div>
          <Link to="/privacy">{footer.privacy}</Link>
          <Link to="/spufo/datenschutz_app">{footer.appPrivacy}</Link>
          <Link to="/impressum">{footer.legal}</Link>
        </div>
        <p className="footer-swiss">
          {footer.swiss}
          <span className="swiss-cross">+</span>
        </p>
      </div>
    </footer>
  );
}
