import { useEffect } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Properties from "./pages/Properties";
import PropertyDetail from "./pages/PropertyDetail";
import Contact from "./pages/Contact";
import Photos from "./pages/Photos";
import { useHashRoute } from "./lib/router";
import { useLanguage } from "./lib/i18n";

function RouteView({ route }) {
  const { path, query } = route;
  if (path === "/") return <Home />;
  if (path === "/biens") return <Properties query={query} />;
  if (path.startsWith("/bien/"))
    return <PropertyDetail slug={decodeURIComponent(path.slice(6))} />;
  if (path === "/contact") return <Contact />;
  if (path === "/photos" && import.meta.env.DEV) return <Photos />;
  return <Home />;
}

export default function App() {
  const route = useHashRoute();
  const { t } = useLanguage();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    const main = document.getElementById("main");
    if (main) {
      main.setAttribute("tabindex", "-1");
      main.focus({ preventScroll: true });
    }
  }, [route.path]);

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById("main")?.focus();
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[200] focus:rounded focus:bg-navy focus:px-4 focus:py-2 focus:text-cream"
      >
        {t("nav.home")}
      </a>
      <Header path={route.path} />
      <div className="relative">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={route.path}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <RouteView route={route} />
          </motion.div>
        </AnimatePresence>
      </div>
      <Footer />
    </MotionConfig>
  );
}
