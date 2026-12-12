import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import type { SiteNavigation } from "./SiteFrame";
import { siteLinks, type Site } from "../../siteLinks";
import LanguageMenu from "./LanguageMenu";
import { useExperienceCopy } from "./content";

function useCurrentSection(sections: readonly string[]) {
  const [active, setActive] = useState<string>();
  useEffect(() => {
    const elements = sections.map((id) => document.getElementById(id));
    if (!elements[0]) return;
    const update = () => {
      const line = window.innerHeight * 0.35;
      const current = elements.find((element) => {
        const bounds = element?.getBoundingClientRect();
        return bounds && bounds.top <= line && bounds.bottom > line;
      });
      setActive(current?.id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [sections]);
  return active;
}

export default function ExperienceHeader({
  navigation,
  theme,
}: {
  navigation: SiteNavigation;
  theme: Site;
}) {
  const otherSite = theme === "spufo" ? siteLinks.twojo : siteLinks.spufo;
  const { Logo, items, sections, contactTo } = navigation;
  const { nav } = useExperienceCopy();
  const { pathname } = useLocation();
  const current = useCurrentSection(sections);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!menuOpen) return;
    const desktop = window.matchMedia("(min-width: 1061px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    const closeOutside = (event: Event) => {
      if (
        event.target instanceof Node &&
        !header.current?.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [menuOpen]);

  const links = items.map(({ to, label, section, active }) => (
    <Link
      key={to}
      to={to}
      aria-current={
        active
          ? "page"
          : section && section === current
            ? "location"
            : undefined
      }
      onClick={() => setMenuOpen(false)}
    >
      {label}
    </Link>
  ));
  const contact = (
    <Link
      className="button button-contrast"
      to={contactTo}
      aria-current={
        pathname.replace(/\/$/, "") === contactTo ? "page" : undefined
      }
      onClick={() => setMenuOpen(false)}
    >
      {nav.contact}
      <ArrowUpRight size={16} aria-hidden="true" />
    </Link>
  );
  const switchSite = (
    <Link
      to={otherSite.home}
      viewTransition
      className="site-switch"
      onClick={() => setMenuOpen(false)}
    >
      {otherSite.name}
      <ArrowUpRight size={15} aria-hidden="true" />
    </Link>
  );

  return (
    <header ref={header} className="site-header">
      <div className="header-inner section-wrap">
        <Logo onClick={() => setMenuOpen(false)} />
        <nav className="desktop-nav" aria-label={nav.label}>
          {links}
          {switchSite}
        </nav>
        <div className="header-actions">
          <LanguageMenu onOpen={() => setMenuOpen(false)} />
          {contact}
          <button
            ref={menuButton}
            className="menu-toggle"
            aria-label={menuOpen ? nav.close : nav.open}
            aria-expanded={menuOpen}
            aria-controls={menuOpen ? "mobile-navigation" : undefined}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav
          className="mobile-navigation"
          id="mobile-navigation"
          aria-label={nav.label}
        >
          {links}
          {switchSite}
          {contact}
        </nav>
      )}
    </header>
  );
}
