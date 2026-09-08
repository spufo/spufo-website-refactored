import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import SpufoExperience from "./components/experience/SpufoExperience";
import RouteLifecycle from "./RouteLifecycle";

const LegacySite = lazy(() => import("./components/LegacySite"));
const companyRoutes = [
  "/twojo",
  "/about",
  "/mobile",
  "/application",
  "/interactive",
  "/blog",
];

export default function App() {
  return (
    <BrowserRouter>
      <RouteLifecycle>
        <Suspense
          fallback={
            <div className="route-loading" role="status">
              SPUFO<span>…</span>
            </div>
          }
        >
          <Routes>
            {companyRoutes.map((path) => (
              <Route key={path} path={path} element={<LegacySite />} />
            ))}
            <Route path="*" element={<SpufoExperience />} />
          </Routes>
        </Suspense>
      </RouteLifecycle>
    </BrowserRouter>
  );
}
