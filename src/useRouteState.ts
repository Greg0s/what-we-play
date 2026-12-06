import { useEffect, useRef, useState } from "react";
import { DEFAULT_PLAYERS } from "./games";
import { DEFAULT_LANGUAGE, detectLanguage } from "./i18n/config";
import { useIsomorphicLayoutEffect } from "./i18n/useIsomorphicLayoutEffect";
import { useTranslation } from "./i18n/useTranslation";
import { buildPath, parseRoute, type Route } from "./routes";
import { useDocumentMeta } from "./useDocumentMeta";

/**
 * How the next URL change is recorded. Discrete moves (a language switch, a
 * key of the keypad) deserve a history entry. Stepping past ten does not: it
 * would push one entry per click.
 */
export type HistoryMode = "pushState" | "replaceState";

export type RouteState = {
  players: number;
  isHome: boolean;
  /** Shows the page for `players`, recording the URL change with `mode`. */
  goToPlayers: (players: number, mode: HistoryMode) => void;
  /** Back to the language's own landing page, at the default player count. */
  goToHome: () => void;
};

/**
 * The page the visitor is on (player count, landing or not), kept in step with
 * the address bar, the browser's Back button and the document's head. The
 * language lives in `LanguageProvider`; this hook only reads and follows it.
 *
 * `route` is the one parsed from the URL on arrival: the first render must
 * reproduce it exactly, or hydration breaks (see CLAUDE.md, Rendering).
 */
export function useRouteState(route: Route): RouteState {
  const [players, setPlayers] = useState(route.players);
  const [isHome, setIsHome] = useState(route.isHome);
  const { language, setLanguage } = useTranslation();
  const historyMode = useRef<HistoryMode>("pushState");

  useDocumentMeta({ language, players, isHome });

  // A prefixed URL states the language outright, so it wins. Only the
  // unprefixed entry points fall back to the visitor's own preference, and the
  // history entry is replaced so Back cannot bounce between / and /fr/.
  const hasDetectedLanguage = useRef(false);
  useIsomorphicLayoutEffect(() => {
    if (hasDetectedLanguage.current) return;
    hasDetectedLanguage.current = true;
    if (route.language !== DEFAULT_LANGUAGE) return;

    const preferred = detectLanguage();
    if (preferred === route.language) return;

    setLanguage(preferred);
    window.history.replaceState(null, "", buildPath({ language: preferred, players, isHome }));
  }, [route.language, players, isHome, setLanguage]);

  // Keeps the address bar on the page you are actually looking at, so the URL
  // stays shareable.
  //
  // The mount pass is skipped: the URL is where the route came from, so there is
  // nothing to write, and this effect would otherwise run holding the language
  // from before detection ran, pushing the pre-redirect path back on top of it.
  const hasMounted = useRef(false);
  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }

    const path = buildPath({ language, players, isHome });
    if (window.location.pathname !== path) {
      window.history[historyMode.current](null, "", path);
      historyMode.current = "pushState";
    }
  }, [language, players, isHome]);

  useEffect(() => {
    const onPopState = () => {
      const next = parseRoute(window.location.pathname);
      setPlayers(next.players);
      setIsHome(next.isHome);
      setLanguage(next.language);
    };

    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [setLanguage]);

  const goToPlayers = (next: number, mode: HistoryMode) => {
    historyMode.current = mode;
    setPlayers(next);
    setIsHome(false);
  };

  const goToHome = () => {
    historyMode.current = "pushState";
    setPlayers(DEFAULT_PLAYERS);
    setIsHome(true);
  };

  return { players, isHome, goToPlayers, goToHome };
}
