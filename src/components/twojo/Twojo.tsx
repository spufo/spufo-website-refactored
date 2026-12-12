import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { siteLinks } from "../../siteLinks";
import { SwissFlag } from "../experience/Brand";
import { useExperienceCopy } from "../experience/content";
import { useTwojoCopy } from "./content";
import { services } from "./routes";
import AlpinePhoto from "./AlpinePhoto";

function Studio() {
  const { hero, team } = useTwojoCopy();
  const { partner } = useExperienceCopy();
  return (
    <section
      id="studio"
      tabIndex={-1}
      className="hero studio-cover section-wrap"
      aria-labelledby="studio-heading"
    >
      <div className="hero-copy">
        <p className="eyebrow">
          <SwissFlag />
          {hero.place}
        </p>
        <h1 id="studio-heading">
          {hero.line1} <br />
          {hero.line2}
          <span className="period">.</span>
        </h1>
        <p className="hero-description">{hero.description}</p>
        <div className="hero-actions">
          <Link className="button button-accent" to="/twojo/contact">
            {hero.cta}
            <ArrowUpRight size={19} />
          </Link>
          <Link className="text-link" to="#solutions">
            {hero.more}
            <ArrowDown size={17} />
          </Link>
        </div>
      </div>
      <AlpinePhoto />
      <a
        className="collaboration"
        href="https://for-zh.ch"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img
          src="/assets/images/Logo_FOR_RGB-White.svg"
          alt=""
          width="269"
          height="150"
        />
        <span>
          {hero.partner}
          <strong>{partner.name}</strong>
        </span>
      </a>
      <Link className="team-preview" to="/about">
        <img src="/assets/images/team.jpg" alt="" width="1024" height="683" />
        {team.title}
        <span className="circle-button">
          <ArrowUpRight size={19} />
        </span>
      </Link>
    </section>
  );
}

function Services() {
  const copy = useTwojoCopy();
  return (
    <section
      id="solutions"
      tabIndex={-1}
      aria-labelledby="services-heading"
      className="studio-band"
    >
      <div className="section-wrap">
        <p className="eyebrow section-label">{copy.nav.services}</p>
        <h2 id="services-heading">
          {copy.servicesTitle}
          <span className="period">.</span>
        </h2>
        <ul className="service-index">
          {services.map((id, index) => (
            <li key={id}>
              <Link to={"/" + id}>
                <span className="studio-number">0{index + 1}</span>
                <h3>{copy[id].title}</h3>
                <p>{copy[id].summary}</p>
                <span className="circle-button">
                  <ArrowUpRight size={21} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Product() {
  const { hero } = useExperienceCopy();
  const { work, productCta } = useTwojoCopy();
  return (
    <section
      className="studio-product section-wrap"
      aria-labelledby="product-heading"
    >
      <div>
        <p className="eyebrow section-label">{work}</p>
        <h2 id="product-heading">
          <img
            src="/assets/images/Curved_FinalSpufoLogo.svg"
            alt=""
            width="52"
            height="52"
          />
          SPUFO
        </h2>
        <p className="hero-description">{hero.description}</p>
        <Link
          to={siteLinks.spufo.home}
          viewTransition
          className="underlined-link"
        >
          {productCta}
          <ArrowUpRight size={18} />
        </Link>
      </div>
      <div className="studio-print">
        <img
          src="/assets/experience/fingerprint.webp"
          alt=""
          loading="lazy"
          width="1254"
          height="1254"
        />
      </div>
    </section>
  );
}

export default function Twojo() {
  return (
    <>
      <Studio />
      <Services />
      <Product />
    </>
  );
}
