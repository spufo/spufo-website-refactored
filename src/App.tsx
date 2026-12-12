import {
  createBrowserRouter,
  matchPath,
  Outlet,
  RouterProvider,
  useLocation,
} from "react-router-dom";
import { RotateCw } from "lucide-react";
import { useExperienceCopy } from "./components/experience/content";
import { siteLinks } from "./siteLinks";
import SpufoExperience from "./components/experience/SpufoExperience";
import RouteLifecycle from "./RouteLifecycle";
import { twojoPages } from "./components/twojo/routes";

// The company domain also serves the studio at its root. Product domains
// and local previews open SPUFO. Both brands always have explicit paths.
const companyHost = ["twojo.ch", "www.twojo.ch"].includes(
  window.location.hostname,
);
const companyRoutes = companyHost
  ? [...twojoPages, { key: "studio" as const, path: "/" }]
  : twojoPages;

function RouteError() {
  const { pathname } = useLocation();
  const { pageError } = useExperienceCopy();
  const theme = companyRoutes.some(({ path }) => matchPath(path, pathname))
    ? "twojo"
    : "spufo";
  const site = siteLinks[theme];
  return (
    <main className={`experience ${theme}`}>
      <div className="page-message section-wrap">
        <a className="eyebrow section-label" href={site.home}>
          {site.name}
        </a>
        <h1>{pageError.title}</h1>
        <button
          type="button"
          className="button button-accent"
          onClick={() => window.location.reload()}
        >
          {pageError.reload}
          <RotateCw size={18} aria-hidden="true" />
        </button>
      </div>
    </main>
  );
}

const router = createBrowserRouter([
  {
    errorElement: <RouteError />,
    element: (
      <RouteLifecycle>
        <Outlet />
      </RouteLifecycle>
    ),
    hydrateFallbackElement: (
      <div className="experience twojo route-loading" role="status">
        <span>Twojo…</span>
      </div>
    ),
    children: [
      ...companyRoutes.map(({ key, path }) => ({
        path,
        lazy: async () => {
          const { default: TwojoSite } =
            await import("./components/twojo/TwojoSite");
          return { element: <TwojoSite page={key} /> };
        },
      })),
      { path: "*", element: <SpufoExperience /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
