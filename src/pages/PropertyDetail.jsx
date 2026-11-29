import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import SmartImage from "../components/SmartImage";
import PropertyCard from "../components/PropertyCard";
import WhatsAppForm from "../components/WhatsAppForm";
import Reveal from "../components/Reveal";
import {
  ArrowIcon,
  AreaIcon,
  BathIcon,
  BedIcon,
  CheckIcon,
  CloseIcon,
  PinIcon,
} from "../components/Icons";
import { IMAGE_EXTENSIONS, getPropertyImage, imagePath } from "../data/images";
import { PROPERTIES, getPropertyBySlug } from "../data/properties";
import { formatPrice, useSeo } from "../lib/format";
import { useLanguage } from "../lib/i18n";

const PropertyMap = lazy(() => import("../components/PropertyMap"));

export default function PropertyDetail({ slug }) {
  const { t, l, localize, language, isRtl } = useLanguage();
  const property = getPropertyBySlug(slug);
  const [lightbox, setLightbox] = useState(null);
  const [extensionIndex, setExtensionIndex] = useState(0);
  const closeRef = useRef(null);

  const localizedTitle = property ? localize(property.title) : t("detail.notFoundTitle");
  const localizedDescription = property
    ? localize(property.description)
    : t("detail.notFoundText");
  useSeo(
    `${localizedTitle} | Vantage Oman`,
    localizedDescription.slice(0, 160),
  );

  useEffect(() => setExtensionIndex(0), [lightbox]);

  useEffect(() => {
    if (lightbox === null) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setLightbox(null);
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        const forward = isRtl ? event.key === "ArrowLeft" : event.key === "ArrowRight";
        const photos = property?.photos ?? [];
        setLightbox((current) => {
          if (current === null) return current;
          return (current + (forward ? 1 : -1) + photos.length) % photos.length;
        });
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [lightbox, isRtl, property, closeRef]);

  if (!property) {
    return (
      <main id="main" className="flex min-h-dvh items-center justify-center px-5 pt-[72px]">
        <div className="text-center">
          <h1 className="heading-font text-4xl text-navy">
            {t("detail.notFoundTitle")}
          </h1>
          <p className="mt-3 text-ink/70">{t("detail.notFoundText")}</p>
          <a
            href="#/biens"
            className="mt-6 inline-flex min-h-12 items-center rounded-sm bg-bronze px-6 text-sm font-semibold text-white"
          >
            {t("detail.back")}
          </a>
        </div>
      </main>
    );
  }

  const photos = property.photos;
  const similar = PROPERTIES.filter(
    (item) => item.id !== property.id && (item.type === property.type || item.zone === property.zone),
  ).slice(0, 3);

  return (
    <main id="main" className="pt-[72px]">
      <div className="mx-auto max-w-[1280px] px-5 py-6 md:px-8 md:py-9">
        <a
          href="#/biens"
          className="inline-flex min-h-11 items-center gap-2 text-sm text-bronze-dark hover:text-navy"
        >
          <ArrowIcon next={false} size={17} />
          {t("detail.back")}
        </a>

        <div className="mt-5 grid gap-8 lg:grid-cols-[1.45fr_1fr] lg:gap-12">
          <div>
            <motion.div layout className="overflow-hidden rounded-lg">
              <button
                type="button"
                onClick={() => setLightbox(0)}
                className="block w-full cursor-pointer"
                aria-label={t("detail.open", { index: 1 })}
              >
                <SmartImage
                  slot={getPropertyImage(photos[0])}
                  layoutId={`property-photo-${property.slug}`}
                  priority
                />
              </button>
            </motion.div>
            <div className="mt-3 grid grid-cols-3 gap-3">
              {photos.slice(1).map((photo, index) => (
                <button
                  key={photo}
                  type="button"
                  onClick={() => setLightbox(index + 1)}
                  className="overflow-hidden rounded-md"
                  aria-label={t("detail.open", { index: index + 2 })}
                >
                  <SmartImage
                    slot={getPropertyImage(photo)}
                    layoutId={`gallery-${property.slug}-${index + 1}`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-sm bg-navy px-2.5 py-1 text-cream">
                {l("status", property.status)}
              </span>
              <span className="rounded-sm border border-bronze/50 px-2.5 py-1 text-bronze-dark">
                {l("type", property.type)}
              </span>
              <span className="text-ink/55" dir="ltr">
                {t("detail.ref", { ref: property.reference })}
              </span>
            </div>
            <h1 className="heading-font mt-4 text-4xl leading-tight text-navy md:text-5xl">
              {localizedTitle}
            </h1>
            <p className="mt-3 flex items-center gap-1.5 text-sm text-ink/60">
              <PinIcon size={16} />
              {l("zone", property.zone)}
            </p>
            <p dir="ltr" className="num mt-6 text-3xl font-semibold text-bronze-dark">
              {formatPrice(property.price, language)}
              {property.status === "rent" && (
                <span className="ms-2 text-sm font-normal text-ink/60">
                  / {t("detail.perMonth")}
                </span>
              )}
            </p>
            <div className="mt-7 grid grid-cols-3 gap-3 border-y border-stone py-5">
              {[
                { icon: <BedIcon size={20} />, value: property.bedrooms, label: t("common.bed") },
                { icon: <BathIcon size={20} />, value: property.bathrooms, label: t("common.bath") },
                {
                  icon: <AreaIcon size={20} />,
                  value: `${property.area} ${t("common.area")}`,
                  label: "",
                },
              ].map((fact) => (
                <div key={fact.label || "area"} className="flex flex-col items-center gap-1 text-center">
                  <span className="text-bronze-dark">{fact.icon}</span>
                  <span className="num text-lg font-semibold text-navy">{fact.value}</span>
                  {fact.label && <span className="text-[11px] text-ink/55">{fact.label}</span>}
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-lg border border-stone bg-white p-6 shadow-soft">
              <h2 className="heading-font text-2xl text-navy">{t("detail.visit.title")}</h2>
              <p className="mt-2 mb-5 text-sm text-ink/65">{t("detail.visit.text")}</p>
              <WhatsAppForm variant="visit" reference={property.reference} />
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="heading-font text-3xl text-navy">
              {t("detail.description")}
            </h2>
            <p className="mt-4 leading-loose text-ink/75">{localizedDescription}</p>
            <h2 className="heading-font mt-10 text-3xl text-navy">
              {t("detail.features")}
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {property.amenities.map((amenity) => (
                <li key={amenity.en} className="flex items-center gap-2 text-sm text-ink/75">
                  <CheckIcon size={16} className="shrink-0 text-bronze-dark" />
                  {localize(amenity)}
                </li>
              ))}
            </ul>
            <h2 className="heading-font mt-10 text-3xl text-navy">
              {t("detail.legal")}
            </h2>
            <p className="mt-3 text-sm text-ink/60">
              {property.legalInformation || t("detail.legalEmpty")}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="heading-font text-3xl text-navy">{t("detail.location")}</h2>
            <p className="mt-2 mb-4 text-sm text-ink/60">{t("detail.locationNote")}</p>
            <Suspense
              fallback={
                <div className="h-[360px] animate-pulse rounded-lg border border-stone bg-stone" />
              }
            >
              <PropertyMap
                properties={[property]}
                selectedId={property.id}
                onSelect={() => {}}
              />
            </Suspense>
          </Reveal>
        </div>

        {similar.length > 0 && (
          <section className="mt-20" aria-labelledby="similar-title">
            <h2 id="similar-title" className="heading-font text-3xl text-navy">
              {t("detail.similar")}
            </h2>
            <div className="relative mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((item) => (
                <PropertyCard key={item.id} property={item} />
              ))}
            </div>
          </section>
        )}
      </div>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/95 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={t("detail.gallery")}
            onClick={(event) => {
              if (event.target === event.currentTarget) setLightbox(null);
            }}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={() => setLightbox(null)}
              aria-label={t("detail.close")}
              className="absolute end-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <CloseIcon size={22} />
            </button>
            <button
              type="button"
              onClick={() =>
                setLightbox((current) => (current - 1 + photos.length) % photos.length)
              }
              aria-label={t("detail.previous")}
              className="absolute start-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:start-6"
            >
              <ArrowIcon next={false} size={24} />
            </button>
            <motion.img
              key={photos[lightbox]}
              layoutId={
                lightbox === 0
                  ? `property-photo-${property.slug}`
                  : `gallery-${property.slug}-${lightbox}`
              }
              src={imagePath(
                getPropertyImage(photos[lightbox]),
                IMAGE_EXTENSIONS[extensionIndex],
              )}
              alt={localize(getPropertyImage(photos[lightbox]).alt)}
              onError={() => {
                if (extensionIndex < IMAGE_EXTENSIONS.length - 1) {
                  setExtensionIndex((current) => current + 1);
                }
              }}
              className="max-h-[82dvh] max-w-[92vw] object-contain"
            />
            <button
              type="button"
              onClick={() => setLightbox((current) => (current + 1) % photos.length)}
              aria-label={t("detail.next")}
              className="absolute end-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:end-6"
            >
              <ArrowIcon size={24} />
            </button>
            <span className="absolute bottom-5 start-1/2 -translate-x-1/2 text-xs text-cream/70" dir="ltr">
              {t("detail.of", { current: lightbox + 1, total: photos.length })}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
