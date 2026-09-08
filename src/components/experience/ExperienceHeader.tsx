import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom";
import { useExperienceCopy } from "./content";

export default function ExperienceHeader() {
  const copy = useExperienceCopy();
  const { i18n } = useTranslation();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const links = [
    { href: "/#platform", label: copy.nav.platform },
    { href: "/#workflow", label: copy.nav.workflow },
    { href: "/#built-for-you", label: copy.nav.field },
  ];
  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);
  return (
    <header className="site-header">
      <Link
        className="brand"
        to="/"
        aria-label={copy.nav.home}
        onClick={() => setMenuOpen(false)}
      >
        <img
          src="/assets/images/Curved_FinalSpufoLogo.svg"
          alt=""
          width="31"
          height="35"
        />
        <span>
          spufo<span className="brand-period">.</span>
        </span>
      </Link>
      <nav className="desktop-nav" aria-label={copy.nav.platform}>
        {links.map((link) => (
          <Link key={link.href} to={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>
      <div className="header-actions">
        <div className="language-control">
          <select
            aria-label={copy.nav.language}
            value={i18n.resolvedLanguage?.split("-")[0] ?? "en"}
            onChange={(event) => {
              void i18n.changeLanguage(event.target.value);
            }}
          >
            <option value="en">EN</option>
            <option value="de">DE</option>
            <option value="fr">FR</option>
            <option value="it">IT</option>
          </select>
          <ChevronDown size={12} aria-hidden="true" />
        </div>
        <Link
          className="button button-small button-light"
          to="/contact"
          aria-current={pathname === "/contact" ? "page" : undefined}
          onClick={() => setMenuOpen(false)}
        >
          <span className="header-contact-label">{copy.nav.contact}</span>
          <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
        <button
          ref={menuButton}
          className="menu-toggle"
          aria-label={menuOpen ? copy.nav.close : copy.nav.open}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
      {menuOpen && (
        <nav
          className="mobile-navigation"
          id="mobile-navigation"
          aria-label={copy.nav.platform}
        >
          {links.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
              <ArrowUpRight size={18} />
            </Link>
          ))}
          <Link to="/contact" onClick={() => setMenuOpen(false)}>
            {copy.nav.contact}
            <ArrowUpRight size={18} />
          </Link>
        </nav>
      )}
    </header>
  );
}
