import { ArrowUpRight } from "lucide-react";
import { lazy, Suspense, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import ExperienceFooter from "./ExperienceFooter";
import ExperienceHeader from "./ExperienceHeader";
import ExperienceLanding from "./ExperienceLanding";
import { useExperienceCopy } from "./content";
import { ReadingProgress } from "./Motion";
import { RouteReady } from "../../RouteLifecycle";
import "./experience.css";
import "./workbench.css";
import "./contactless.css";
import "./instruments.css";

const Privacy = lazy(() => import("../general/Privacy"));
const Impressum = lazy(() => import("../general/Impressum"));
const AppPrivacy = lazy(() => import("../spufo/AppPrivacy"));
const CapabilityPage = lazy(() => import("./CapabilityPage"));
const ContactPage = lazy(() => import("./ContactPage"));

function NotFound() {
  const { notFound } = useExperienceCopy();
  return (
    <section className="not-found section-wrap">
      <p className="eyebrow">{notFound.eyebrow}</p>
      <h1>{notFound.title}</h1>
      <p>{notFound.body}</p>
      <Link className="button button-orange" to="/">
        {notFound.button}
        <ArrowUpRight size={18} />
      </Link>
    </section>
  );
}

export default function SpufoExperience() {
  const copy = useExperienceCopy();
  const { i18n } = useTranslation();
  const location = useLocation();
  useEffect(() => {
    const pageTitles: Record<string, string> = {
      "/contact": copy.nav.contact,
      "/spufo/evidence-collection": copy.workflow.steps[0].label,
      "/spufo/image-editing": copy.workflow.steps[1].label,
      "/spufo/quality-assessment": copy.workflow.steps[2].label,
      "/spufo/export": copy.workflow.steps[3].label,
      "/spufo/ruler-recognition": copy.platform.features[0].title,
      "/spufo/forensic-success": copy.nav.field,
      "/privacy": copy.footer.privacy,
      "/datenschutz": copy.footer.privacy,
      "/impressum": copy.footer.legal,
      "/spufo/datenschutz_app": copy.footer.appPrivacy,
    };
    const path = location.pathname.replace(/\/$/, "") || "/";
    const title = pageTitles[path]
      ? `${pageTitles[path]} — SPUFO`
      : `SPUFO — ${copy.hero.line1} ${copy.hero.line2} ${copy.hero.accent}`;
    document.title = title;
    document.documentElement.lang =
      i18n.resolvedLanguage?.split("-")[0] ?? "en";
    const setMeta = (selector: string, value: string) =>
      document
        .querySelector<HTMLMetaElement>(selector)
        ?.setAttribute("content", value);
    setMeta('meta[name="title"]', title);
    setMeta('meta[name="description"]', copy.hero.description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', copy.hero.description);
    setMeta('meta[property="twitter:title"]', title);
    setMeta('meta[property="twitter:description"]', copy.hero.description);
    document
      .querySelector<HTMLLinkElement>('link[rel="icon"]')
      ?.setAttribute("href", "/assets/images/Curved_FinalSpufoLogo.svg");
  }, [copy, i18n.resolvedLanguage, location.pathname]);

  return (
    <div className="experience">
      <ReadingProgress />
      <a className="skip-link" href="#main-content">
        {copy.nav.skip}
      </a>
      <ExperienceHeader key={location.pathname} />
      <main id="main-content" tabIndex={-1}>
        <Suspense
          fallback={
            <div className="route-loading" role="status">
              SPUFO<span>…</span>
            </div>
          }
        >
          <RouteReady />
          <Routes>
            <Route path="/" element={<ExperienceLanding />} />
            <Route path="/spufo" element={<ExperienceLanding />} />
            <Route
              path="/spufo/evidence-collection"
              element={<CapabilityPage capability="capture" />}
            />
            <Route
              path="/spufo/image-editing"
              element={<CapabilityPage capability="editing" />}
            />
            <Route
              path="/spufo/ruler-recognition"
              element={<CapabilityPage capability="ruler" />}
            />
            <Route
              path="/spufo/quality-assessment"
              element={<CapabilityPage capability="quality" />}
            />
            <Route
              path="/spufo/export"
              element={<CapabilityPage capability="export" />}
            />
            <Route
              path="/spufo/forensic-success"
              element={<CapabilityPage capability="field" />}
            />
            <Route path="/contact" element={<ContactPage />} />
            <Route
              path="/privacy"
              element={
                <div className="legal-document">
                  <Privacy />
                </div>
              }
            />
            <Route
              path="/datenschutz"
              element={
                <div className="legal-document">
                  <Privacy />
                </div>
              }
            />
            <Route
              path="/impressum"
              element={
                <div className="legal-document">
                  <Impressum />
                </div>
              }
            />
            <Route
              path="/spufo/datenschutz_app"
              element={
                <div className="legal-document">
                  <AppPrivacy />
                </div>
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <ExperienceFooter />
    </div>
  );
}
