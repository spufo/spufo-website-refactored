import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { siteLinks } from "../../siteLinks";
import { useExperienceCopy } from "./content";

export function Brand({ onClick }: { onClick?: () => void }) {
  const { nav } = useExperienceCopy();
  return (
    <Link
      className="brand"
      to={siteLinks.spufo.home}
      aria-label={nav.home}
      onClick={onClick}
    >
      <img
        src="/assets/images/Curved_FinalSpufoLogo.svg"
        alt=""
        width="38"
        height="38"
      />
      SPUFO
    </Link>
  );
}

export function DemoLink() {
  const { hero } = useExperienceCopy();
  return (
    <Link className="button button-accent" to="/contact?interest=demo">
      {hero.cta}
      <ArrowUpRight size={19} aria-hidden="true" />
    </Link>
  );
}

export function SwissFlag() {
  return (
    <svg
      className="swiss-flag"
      width="16"
      height="16"
      viewBox="0 0 32 32"
      aria-hidden="true"
    >
      <rect width="32" height="32" fill="#ed291b" />
      <path d="M13 6h6v7h7v6h-7v7h-6v-7H6v-6h7z" fill="#fff" />
    </svg>
  );
}
