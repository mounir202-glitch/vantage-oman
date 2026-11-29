import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Logo from "./Logo";
import { CloseIcon, MenuIcon } from "./Icons";
import { useLanguage } from "../lib/i18n";
import { navigate } from "../lib/router";

export default function Header({ path }) {
  const { t, isRtl, otherLanguage, toggleLanguage } = useLanguage();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const overHero = path === "/" && !scrolled;

  useMotionValueEvent(scrollY, "change", (value) => {
    setScrolled(value > 16);
  });

  useEffect(() => setOpen(false), [path]);

  const goAbout = () => {
    setOpen(false);
    if (path !== "/") {
      navigate("/");
      window.setTimeout(() => {
        document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
      }, 180);
      return;
    }
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  const links = [
    { label: t("nav.home"), href: "#/", active: path === "/" },
    { label: t("nav.properties"), href: "#/biens", active: path.startsWith("/biens") },
    { label: t("nav.about"), onClick: goAbout, active: false },
    { label: t("nav.contact"), href: "#/contact", active: path === "/contact" },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        overHero
          ? "bg-transparent text-cream"
          : "border-b border-stone bg-cream/95 text-navy backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between gap-4 px-5 md:px-8">
        <Logo light={overHero} compact />
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={link.onClick}
              aria-current={link.active ? "page" : undefined}
              className={`relative py-2 text-sm font-medium transition-colors hover:text-bronze-dark ${
                link.active ? "text-bronze-dark" : ""
              } ${overHero ? "!text-cream hover:!text-bronze" : ""}`}
            >
              {link.label}
              {link.active && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute bottom-0 start-0 h-px w-full bg-bronze"
                />
              )}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={t("nav.language")}
            className={`min-h-11 rounded-full border px-3.5 text-xs font-semibold tracking-wide transition-colors ${
              overHero
                ? "border-cream/50 text-cream hover:bg-cream/10"
                : "border-stone text-navy hover:border-bronze"
            }`}
          >
            {otherLanguage}
          </button>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? t("nav.close") : t("nav.menu")}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className={`flex h-11 w-11 items-center justify-center rounded-full md:hidden ${
              overHero ? "text-cream" : "text-navy"
            }`}
          >
            {open ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0, x: isRtl ? -24 : 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: isRtl ? -16 : 16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-stone bg-cream px-5 pb-6 pt-3 shadow-soft md:hidden"
            aria-label="Mobile"
          >
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(event) => {
                  if (link.onClick) {
                    event.preventDefault();
                    link.onClick();
                  } else {
                    setOpen(false);
                  }
                }}
                aria-current={link.active ? "page" : undefined}
                className={`flex min-h-14 items-center border-b border-stone text-lg text-navy ${
                  link.active ? "text-bronze-dark" : ""
                }`}
              >
                {link.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
