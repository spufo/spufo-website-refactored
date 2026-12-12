import { Suspense, type ComponentType, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { RouteReady } from "../../RouteLifecycle";
import type { Site } from "../../siteLinks";
import { useExperienceCopy } from "./content";
import ExperienceHeader from "./ExperienceHeader";
import ExperienceFooter from "./ExperienceFooter";
import "./experience.css";
import "./pages.css";

export interface SiteNavigation {
  Logo: ComponentType<{ onClick?: () => void }>;
  sections: readonly string[];
  items: { label: string; to: string; section?: string; active?: boolean }[];
  contactTo: string;
  companyLink: ReactNode;
  companyDetails?: ReactNode;
}

export default function SiteFrame({
  navigation,
  theme,
  children,
}: {
  navigation: SiteNavigation;
  theme: Site;
  children: ReactNode;
}) {
  const { nav } = useExperienceCopy();
  const { pathname } = useLocation();
  return (
    <div className={`experience ${theme}`}>
      <a className="skip-link" href="#main-content">
        {nav.skip}
      </a>
      <ExperienceHeader key={pathname} navigation={navigation} theme={theme} />
      <main id="main-content" tabIndex={-1}>
        <Suspense
          fallback={
            <div className="route-loading" role="status">
              {theme === "spufo" ? "SPUFO" : "Twojo"}
              <span>…</span>
            </div>
          }
        >
          <RouteReady />
          {children}
        </Suspense>
      </main>
      <ExperienceFooter navigation={navigation} theme={theme} />
    </div>
  );
}
