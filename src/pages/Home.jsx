import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import SearchBar from "../components/SearchBar";
import PropertyCard from "../components/PropertyCard";
import SmartImage from "../components/SmartImage";
import HeroVideo from "../components/HeroVideo";
import Reveal from "../components/Reveal";
import SectionHeading from "../components/SectionHeading";
import { ArrowIcon, CheckIcon } from "../components/Icons";
import { IMAGES } from "../data/images";
import { PROPERTIES, STATS, ZONES } from "../data/properties";
import { SEO } from "../data/site";
import { formatNumber, useSeo } from "../lib/format";
import { useLanguage } from "../lib/i18n";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

function Counter({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduceMotion = useReducedMotion();
  const count = useMotionValue(0);
  const [display, setDisplay] = useState(reduceMotion ? value : 0);

  useMotionValueEvent(count, "change", (latest) => setDisplay(Math.round(latest)));

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      setDisplay(value);
      return;
    }
    const controls = animate(count, value, { duration: 1.4, ease: "easeOut" });
    return () => controls.stop();
  }, [inView, value, count, reduceMotion]);

  return (
    <span ref={ref} className="num block">
      {formatNumber(display)}+
    </span>
  );
}

export default function Home() {
  const { t, localize, language } = useLanguage();
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const meta = SEO.home[language];
  useSeo(meta.title, meta.description);

  const featured = PROPERTIES.filter((property) => property.featured).slice(0, 4);

  return (
    <main id="main">
      <section
        ref={heroRef}
        className="relative flex min-h-dvh items-center overflow-hidden bg-navy pt-24 text-cream"
      >
        <motion.div
          style={{ y: imageY, scale: 1.1 }}
          className="absolute inset-0 origin-center"
          aria-hidden="true"
        >
          <HeroVideo />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/55 to-navy/85" />

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="relative mx-auto w-full max-w-[1280px] px-5 py-16 md:px-8"
        >
          <motion.p
            variants={item}
            className="text-xs font-semibold uppercase tracking-[0.3em] text-bronze"
          >
            {t("hero.kicker")}
          </motion.p>
          <motion.h1
            variants={item}
            className="heading-font mt-5 max-w-3xl text-5xl leading-[1.05] sm:text-6xl lg:text-7xl"
          >
            {t("hero.title")}
          </motion.h1>
          <motion.p
            variants={item}
            className="mt-5 max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg"
          >
            {t("hero.subtitle")}
          </motion.p>
          <motion.div variants={item} className="mt-9 max-w-4xl">
            <SearchBar />
          </motion.div>
        </motion.div>

        <div className="absolute bottom-5 start-1/2 hidden -translate-x-1/2 text-[11px] uppercase tracking-[0.2em] text-cream/60 lg:block">
          {t("hero.scroll")}
        </div>
      </section>

      <section className="border-b border-stone bg-white py-16 md:py-24" aria-labelledby="stats-title">
        <div className="mx-auto max-w-[1280px] px-5 md:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-bronze-dark">
                {t("stats.title")}
              </p>
              <h2 id="stats-title" className="heading-font mt-2 text-3xl text-navy">
                {t("stats.title")}
              </h2>
            </div>
            <Reveal>
              <p className="text-xs text-ink/50">{t("stats.note")}</p>
            </Reveal>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-stone bg-stone md:grid-cols-4">
            {STATS.map((stat, index) => (
              <Reveal key={stat.key} delay={index * 0.06} className="bg-white">
                <div className="p-6 md:p-8">
                  <p className="heading-font text-4xl text-bronze-dark md:text-5xl">
                    <Counter value={stat.value} />
                  </p>
                  <p className="mt-2 text-sm text-ink/70">{t(stat.key)}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24" aria-labelledby="featured-title">
        <div className="mx-auto max-w-[1280px] px-5 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div id="featured-title">
              <SectionHeading
                kicker={t("featured.kicker")}
                title={t("featured.title")}
                subtitle={t("featured.subtitle")}
              />
            </div>
            <Reveal delay={0.1}>
              <a
                href="#/biens"
                className="inline-flex min-h-12 items-center gap-2 border-b border-bronze text-sm font-medium text-bronze-dark hover:border-navy hover:text-navy"
              >
                {t("featured.all")}
                <ArrowIcon size={17} />
              </a>
            </Reveal>
          </div>
          <div className="relative mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {featured.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      <section className="bg-stone/60 py-16 md:py-24" aria-labelledby="zones-title">
        <div className="mx-auto max-w-[1280px] px-5 md:px-8">
          <div id="zones-title">
            <SectionHeading
              kicker={t("zones.kicker")}
              title={t("zones.title")}
              subtitle={t("zones.subtitle")}
            />
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {ZONES.map((zone, index) => (
              <Reveal key={zone.id} delay={index * 0.08}>
                <a
                  href="#/biens"
                  className="group block overflow-hidden rounded-lg border border-stone bg-white shadow-soft"
                >
                  <SmartImage
                    slot={IMAGES.zones[index]}
                    imgClassName="transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="p-6">
                    <h3 className="heading-font text-2xl text-navy">
                      {localize(zone.title)}
                    </h3>
                    <p className="mt-2 text-sm text-ink/65">{localize(zone.text)}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-bronze-dark">
                      {t("zones.explore")}
                      <ArrowIcon size={16} />
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy py-16 text-cream md:py-24" aria-labelledby="services-title">
        <div className="mx-auto max-w-[1280px] px-5 md:px-8">
          <div id="services-title">
            <SectionHeading
              light
              kicker={t("services.kicker")}
              title={t("services.title")}
            />
          </div>
          <div className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5].map((number, index) => (
              <Reveal key={number} delay={index * 0.05}>
                <div className="flex gap-4 border-t border-cream/20 pt-5">
                  <span className="num pt-1 text-xs text-bronze">
                    {String(number).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="heading-font text-xl text-cream">
                      {t(`services.${number}.title`)}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-cream/65">
                      {t(`services.${number}.text`)}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="py-16 md:py-24" aria-labelledby="about-title">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-5 md:grid-cols-2 md:items-center md:gap-16 md:px-8">
          <Reveal className="grid grid-cols-2 gap-4">
            <SmartImage slot={IMAGES.about1} className="rounded-lg" />
            <SmartImage slot={IMAGES.about2} className="mt-10 rounded-lg" />
          </Reveal>
          <div>
            <div id="about-title">
              <SectionHeading
                kicker={t("about.kicker")}
                title={t("about.title")}
              />
            </div>
            <Reveal delay={0.1}>
              <p className="mt-6 leading-relaxed text-ink/75">{t("about.p1")}</p>
              <p className="mt-4 leading-relaxed text-ink/75">{t("about.p2")}</p>
              <p className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-bronze-dark">
                <CheckIcon size={16} />
                {t("about.signature")}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-bronze-dark py-14 text-cream md:py-20">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-5 md:flex-row md:items-center md:justify-between md:px-8">
          <Reveal>
            <h2 className="heading-font text-3xl md:text-4xl">{t("cta.title")}</h2>
            <p className="mt-2 max-w-xl text-cream/80">{t("cta.text")}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <a
              href="#/contact"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-cream px-6 text-sm font-semibold text-navy transition-colors hover:bg-white"
            >
              {t("cta.button")}
              <ArrowIcon size={17} />
            </a>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
