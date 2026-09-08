import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./general/Navbar";
import Footer from "./general/Footer";
import Twojo from "./twojo/Twojo";
import TwojoAbout from "./twojo/TwojoAbout";
import Blog from "./twojo/Blog";
import MobileDevelopment from "./twojo/mobile/MobileDevelopment";
import BusinessApplication from "./twojo/applications/BusinessApplication";
import Games from "./twojo/games/Games";
import { usePageMeta } from "../hooks/usePageMeta";
import { RouteReady } from "../RouteLifecycle";

export default function LegacySite() {
  const { pathname } = useLocation();
  usePageMeta(false, pathname);
  return (
    <div className="twojo flex flex-col min-h-screen bg-white text-[#1E1E2E]">
      <RouteReady />
      <Navbar activePath={pathname.replace("/", "")} twojo />
      <main className="flex-grow" tabIndex={-1}>
        <Routes>
          <Route path="/twojo" element={<Twojo />} />
          <Route path="/about" element={<TwojoAbout />} />
          <Route path="/mobile" element={<MobileDevelopment />} />
          <Route path="/application" element={<BusinessApplication />} />
          <Route path="/interactive" element={<Games />} />
          <Route path="/blog" element={<Blog />} />
        </Routes>
      </main>
      <Footer twojo />
    </div>
  );
}
