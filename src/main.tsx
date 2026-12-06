import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";
import { LanguageProvider } from "./i18n/LanguageProvider";
import { captureInstallPrompt } from "./install/nativePrompt";
import { parseRoute } from "./routes";
import { ReliefProvider } from "./relief/ReliefProvider";
import { ThemeProvider } from "./theme/ThemeProvider";

// Chromium can say the app is installable before React is up: hold that now.
captureInstallPrompt();

const container = document.getElementById("root")!;

// The URL says which page this is, and the build rendered that same route into
// this file — so parsing it here is what makes the first client render match.
const route = parseRoute(window.location.pathname);

const app = (
  <StrictMode>
    <ThemeProvider>
      <ReliefProvider>
        <LanguageProvider initialLanguage={route.language}>
          <App route={route} />
        </LanguageProvider>
      </ReliefProvider>
    </ThemeProvider>
  </StrictMode>
);

// The production build ships prerendered markup, so we hydrate it. `vite dev`
// serves the bare index.html with an empty root, where there is nothing to
// hydrate and we mount normally.
if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}

// The service worker (written into dist/ by scripts/prerender.js) lets the
// installed app open without a network. Only in the build: `vite dev` has no
// sw.js, and a worker caching dev files would get in the way.
if (import.meta.env.PROD && "serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(() => {
      // Private mode or blocked storage: the site works the same without it.
    });
  });
}
