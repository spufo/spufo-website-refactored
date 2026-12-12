import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
  type ReactNode,
} from "react";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigationType } from "react-router-dom";

type NavigationState = { positions: Map<string, number>; previousPath: string };
const NavigationContext = createContext<NavigationState | null>(null);

export default function RouteLifecycle({ children }: { children: ReactNode }) {
  const location = useLocation();
  const [state] = useState<NavigationState>(() => ({
    positions: new Map(),
    previousPath: location.pathname,
  }));
  const { i18n } = useTranslation();

  useLayoutEffect(() => {
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    return () => {
      window.history.scrollRestoration = previous;
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang =
      i18n.resolvedLanguage?.split("-")[0] ?? "en";
  }, [i18n.resolvedLanguage]);

  return (
    <NavigationContext.Provider value={state}>
      {children}
    </NavigationContext.Provider>
  );
}

// Restore only after lazy route content commits, when its focus and scroll targets exist.
export function RouteReady() {
  const state = useContext(NavigationContext);
  const location = useLocation();
  const navigationType = useNavigationType();

  useLayoutEffect(() => {
    if (!state) return;
    let releaseAnchor: (() => void) | undefined;
    const saved = state.positions.get(location.key);
    if (navigationType === "POP" && saved !== undefined) {
      window.scrollTo({ top: saved, behavior: "instant" });
    } else if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      target?.focus({ preventScroll: true });
      const loading = document.fonts.status === "loading";
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      target?.scrollIntoView({
        behavior: loading || reduceMotion ? "instant" : "smooth",
      });
      // While the web fonts load, anchor to the requested section instead of
      // letting the browser choose a line of text that may wrap differently.
      if (loading && target) {
        const style = document.documentElement.style;
        const previous = style.overflowAnchor;
        style.overflowAnchor = "none";
        const initialScroll = window.scrollY;
        releaseAnchor = () => {
          style.overflowAnchor = previous;
          releaseAnchor = undefined;
        };
        void document.fonts.ready.then(() => {
          if (!releaseAnchor) return;
          // A visitor who has scrolled away keeps their new position.
          if (window.scrollY === initialScroll)
            target.scrollIntoView({ behavior: "instant" });
          releaseAnchor();
        });
      }
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    if (state.previousPath !== location.pathname && !location.hash)
      document
        .querySelector<HTMLElement>("main")
        ?.focus({ preventScroll: true });
    state.previousPath = location.pathname;
    return () => {
      if (releaseAnchor) {
        releaseAnchor();
      } else {
        state.positions.set(location.key, window.scrollY);
      }
    };
  }, [state, location.key, location.pathname, location.hash, navigationType]);
  return null;
}
