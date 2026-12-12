import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { SiteNavigation } from "./SiteFrame";
import { siteLinks, type Site } from "../../siteLinks";
import { SwissFlag } from "./Brand";
import { useExperienceCopy } from "./content";

export default function ExperienceFooter({
  navigation,
  theme,
}: {
  navigation: SiteNavigation;
  theme: Site;
}) {
  const links = siteLinks[theme];
  const { Logo, items, contactTo, companyLink } = navigation;
  const { footer } = useExperienceCopy();
  return (
    <footer className="experience-footer">
      <div className="section-wrap">
        <div className="footer-top">
          <div>
            <Logo />
            <p className="footer-swiss">
              <SwissFlag />
              {footer.swiss}
            </p>
            {navigation.companyDetails}
          </div>
          <div className="footer-links">
            <h2 className="eyebrow">{footer.product}</h2>
            {items.map(({ to, label }) => (
              <Link key={to} to={to}>
                {label}
              </Link>
            ))}
          </div>
          <div className="footer-links">
            <h2 className="eyebrow">{footer.company}</h2>
            {companyLink}
            <Link to={contactTo}>{footer.contact}</Link>
            <a href="mailto:contact@spufo.ch">
              contact@spufo.ch <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
          <a
            className="circle-button"
            href="#main-content"
            aria-label={footer.top}
          >
            <ArrowUp size={19} />
          </a>
        </div>
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} {footer.rights}
          </p>
          <div>
            <Link to={links.privacy}>{footer.privacy}</Link>
            {links.appPrivacy && (
              <Link to={links.appPrivacy}>{footer.appPrivacy}</Link>
            )}
            <Link to={links.imprint}>{footer.legal}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
