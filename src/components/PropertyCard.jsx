import { motion } from "motion/react";
import SmartImage from "./SmartImage";
import { ArrowIcon, AreaIcon, BathIcon, BedIcon, PinIcon } from "./Icons";
import { getPropertyImage } from "../data/images";
import { formatPrice } from "../lib/format";
import { useLanguage } from "../lib/i18n";

export default function PropertyCard({ property, shared = false, onHover, selected = false }) {
  const { language, l, localize, t } = useLanguage();
  const cover = getPropertyImage(property.photos[0]);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      onHoverStart={() => onHover?.(property.id)}
      onHoverEnd={() => onHover?.(null)}
      className={`group h-full overflow-hidden rounded-lg border bg-white shadow-soft transition-colors ${
        selected ? "border-bronze ring-1 ring-bronze" : "border-stone"
      }`}
    >
      <a
        href={`#/bien/${property.slug}`}
        className="block h-full rounded-lg focus-visible:outline-offset-[-3px]"
        aria-label={`${localize(property.title)} — ${t("common.view")}`}
      >
        <div className="relative overflow-hidden">
          <SmartImage
            slot={cover}
            layoutId={shared ? `property-photo-${property.slug}` : undefined}
            imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <span className="absolute top-3 start-3 rounded-sm bg-navy/90 px-2.5 py-1 text-[11px] font-medium tracking-wide text-cream backdrop-blur-sm">
            {l("status", property.status)}
          </span>
          <span className="absolute bottom-3 end-3 rounded-sm bg-cream/95 px-2.5 py-1 text-[11px] text-navy">
            {l("type", property.type)}
          </span>
        </div>
        <div className="flex flex-col p-5">
          <p className="flex items-center gap-1.5 text-xs text-ink/55">
            <PinIcon size={14} />
            {l("zone", property.zone)}
          </p>
          <h3 className="heading-font mt-2 text-[1.6rem] leading-snug text-navy">
            {localize(property.title)}
          </h3>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink/70">
            <span className="inline-flex items-center gap-1">
              <BedIcon size={15} /> {property.bedrooms}
            </span>
            <span className="inline-flex items-center gap-1">
              <BathIcon size={15} /> {property.bathrooms}
            </span>
            <span className="inline-flex items-center gap-1">
              <AreaIcon size={15} /> {property.area} {t("common.area")}
            </span>
          </div>
          <div className="mt-auto flex items-end justify-between gap-3 border-t border-stone pt-4 mt-5">
            <span dir="ltr" className="num text-base font-semibold text-bronze-dark">
              {formatPrice(property.price, language)}
              {property.status === "rent" && (
                <span className="ms-1 text-xs font-normal text-ink/60">
                  / {t("detail.perMonth")}
                </span>
              )}
            </span>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-bronze/40 text-bronze-dark transition-colors group-hover:bg-navy group-hover:text-cream group-hover:border-navy">
              <ArrowIcon size={17} />
            </span>
          </div>
        </div>
      </a>
    </motion.article>
  );
}
