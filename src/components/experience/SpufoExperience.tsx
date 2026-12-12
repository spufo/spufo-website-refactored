import { ArrowUpRight } from "lucide-react";
import { lazy } from "react";
import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import SiteFrame from "./SiteFrame";
import { Brand } from "./Brand";
import { usePageMeta } from "../../hooks/usePageMeta";
import { siteLinks } from "../../siteLinks";
import ExperienceLanding from "./ExperienceLanding";
import { getEnquiry, sections, useExperienceCopy } from "./content";
import "./landing.css";

const Privacy = lazy(() => import("../general/Privacy"));
const Impressum = lazy(() => import("../general/Impressum"));
const AppPrivacy = lazy(() => import("../spufo/AppPrivacy"));
const ContactPage = lazy(() => import("./ContactPage"));

function NotFound() {
  const { notFound } = useExperienceCopy();
  return (
    <section className="page-message section-wrap">
      <p className="eyebrow">{notFound.eyebrow}</p>
      <h1>{notFound.title}</h1>
      <p>{notFound.body}</p>
      <Link className="button button-accent" to={siteLinks.spufo.home}>
        {notFound.button}
        <ArrowUpRight size={18} />
      </Link>
    </section>
  );
}

export default function SpufoExperience() {
  const copy = useExperienceCopy();
  const links = siteLinks.spufo;
  const location = useLocation();
  const enquiry = getEnquiry(
    copy,
    new URLSearchParams(location.search).get("interest"),
  );
  const pageTitles: Record<string, string> = {
    "/contact": enquiry.title,
    [links.privacy]: copy.footer.privacy,
    "/datenschutz": copy.footer.privacy,
    [links.imprint]: copy.footer.legal,
    [links.appPrivacy]: copy.footer.appPrivacy,
  };
  const path = location.pathname.replace(/\/$/, "") || "/";
  const title = pageTitles[path]
    ? `${pageTitles[path]} — SPUFO`
    : `SPUFO — ${copy.hero.line1} ${copy.hero.line2}.`;
  usePageMeta({
    title,
    description: copy.hero.description,
    icon: "/assets/images/Curved_FinalSpufoLogo.svg",
    image: "/assets/experience/fingerprint.webp",
    color: "#f8f8f5",
  });
  return (
    <SiteFrame
      theme="spufo"
      navigation={{
        Logo: Brand,
        sections,
        items: sections.map((section) => ({
          section,
          to: links.home + "#" + section,
          label: copy.nav[section],
        })),
        contactTo: "/contact",
        companyLink: (
          <Link to={siteLinks.twojo.home} viewTransition>
            {copy.footer.about}
          </Link>
        ),
      }}
    >
      <Routes>
        <Route path="/" element={<ExperienceLanding />} />
        <Route path={links.home} element={<ExperienceLanding />} />
        <Route path="/spufo/*" element={<Navigate to={links.home} replace />} />
        <Route path="/contact" element={<ContactPage enquiry={enquiry} />} />
        <Route path={links.privacy} element={<Privacy />} />
        <Route path="/datenschutz" element={<Privacy />} />
        <Route path={links.imprint} element={<Impressum />} />
        <Route path={links.appPrivacy} element={<AppPrivacy />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </SiteFrame>
  );
}
