import { ArrowUpRight } from "lucide-react";
import { lazy } from "react";
import { Link } from "react-router-dom";
import SiteFrame from "../experience/SiteFrame";
import { usePageMeta } from "../../hooks/usePageMeta";
import { siteLinks } from "../../siteLinks";
import { useTwojoCopy } from "./content";
import { services, type CompanyPage } from "./routes";
import { useExperienceCopy } from "../experience/content";
import Twojo from "./Twojo";
import TwojoAbout from "./TwojoAbout";
import Blog from "./Blog";
import ServicePage from "./ServicePage";
import ContactPage from "../experience/ContactPage";
import "./twojo.css";

const Privacy = lazy(() => import("../general/Privacy"));
const Impressum = lazy(() => import("../general/Impressum"));

function TwojoLogo({ onClick }: { onClick?: () => void }) {
  return (
    <Link to="/twojo" className="brand" onClick={onClick}>
      <img
        src="/assets/images/Final_Twojo_Logo_White.png"
        alt="Twojo"
        width="2364"
        height="451"
      />
    </Link>
  );
}

const sections = ["studio", "solutions"] as const;

function Page({ page }: { page: CompanyPage }) {
  const { project } = useTwojoCopy();
  switch (page) {
    case "studio":
      return <Twojo />;
    case "team":
      return <TwojoAbout />;
    case "blog":
      return <Blog />;
    case "project":
      return <ContactPage enquiry={project} />;
    case "privacy":
      return <Privacy />;
    case "legal":
      return <Impressum />;
    default:
      return <ServicePage service={page} />;
  }
}

function getPageMeta(
  page: CompanyPage,
  copy: ReturnType<typeof useTwojoCopy>,
  footer: ReturnType<typeof useExperienceCopy>["footer"],
) {
  switch (page) {
    case "studio":
      return {
        title: copy.hero.line1 + " " + copy.hero.line2,
        description: copy.hero.description,
      };
    case "privacy":
    case "legal":
      return {
        title: footer[page],
        description: footer[page] + " · Twojo Software GmbH",
      };
    case "project":
      return { title: copy.project.title, description: copy.project.body };
    default:
      return copy[page];
  }
}

export default function TwojoSite({ page }: { page: CompanyPage }) {
  const copy = useTwojoCopy();
  const { nav } = copy;
  const { footer } = useExperienceCopy();
  const { title, description } = getPageMeta(page, copy, footer);
  const isService = services.some((service) => service === page);
  const image =
    page === "blog"
      ? "srf.jpg"
      : page === "team"
        ? "team.jpg"
        : "matterhorn-cropped.jpg";
  usePageMeta({
    title: title + " — Twojo",
    description,
    icon: "/assets/images/twojo_logo_black.png",
    image: "/assets/images/" + image,
    color: "#101214",
  });
  return (
    <SiteFrame
      theme="twojo"
      navigation={{
        Logo: TwojoLogo,
        sections,
        contactTo: isService ? "#contact" : "/twojo/contact",
        items: [
          { to: "/twojo#studio", section: "studio", label: nav.studio },
          {
            to: "/twojo#solutions",
            section: "solutions",
            label: nav.services,
            active: isService,
          },
          { to: "/about", label: nav.team, active: page === "team" },
          { to: "/blog", label: nav.blog, active: page === "blog" },
        ],
        companyLink: (
          <>
            <Link to={siteLinks.spufo.home} viewTransition>
              SPUFO <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <a
              href="https://www.linkedin.com/company/twojo/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn <ArrowUpRight size={16} />
            </a>
          </>
        ),
        companyDetails: (
          <address>
            Twojo Software GmbH
            <br />
            Suurstoffi 1, 6343 Rotkreuz
            <br />
            CHE-461.740.370
          </address>
        ),
      }}
    >
      <Page key={page} page={page} />
    </SiteFrame>
  );
}
