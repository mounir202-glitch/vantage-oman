import { lazy, Suspense, useCallback, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import PropertyCard from "../components/PropertyCard";
import {
  ChevronDown,
  GridIcon,
  MapIcon,
  SlidersIcon,
} from "../components/Icons";
import { LABELS, SEO } from "../data/site";
import { PROPERTIES } from "../data/properties";
import { useSeo } from "../lib/format";
import { useLanguage } from "../lib/i18n";

const PropertyMap = lazy(() => import("../components/PropertyMap"));

const emptyFilters = {
  status: "",
  type: "",
  zone: "",
  minPrice: "",
  maxPrice: "",
  bedrooms: "",
  bathrooms: "",
};

function priceNumber(value) {
  const parsed = Number(String(value).replace(/[^\d]/g, ""));
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

export default function Properties({ query }) {
  const { t, l, language } = useLanguage();
  const [filters, setFilters] = useState(() => ({
    ...emptyFilters,
    status: query.get("status") ?? "",
    type: query.get("type") ?? "",
    zone: query.get("zone") ?? "",
    maxPrice: query.get("maxPrice") ?? "",
  }));
  const [sort, setSort] = useState("newest");
  const [view, setView] = useState("grid");
  const [filtersOpen, setFiltersOpen] = useState(true);
  const [selectedId, setSelectedId] = useState(null);
  const meta = SEO.properties[language];
  useSeo(meta.title, meta.description);

  const update = (key, value) =>
    setFilters((current) => ({ ...current, [key]: value }));

  const results = useMemo(() => {
    const min = priceNumber(filters.minPrice);
    const max = priceNumber(filters.maxPrice);
    const list = PROPERTIES.filter((property) => {
      if (filters.status && property.status !== filters.status) return false;
      if (filters.type && property.type !== filters.type) return false;
      if (filters.zone && property.zone !== filters.zone) return false;
      if (min !== null && property.price < min) return false;
      if (max !== null && property.price > max) return false;
      if (filters.bedrooms && property.bedrooms < Number(filters.bedrooms)) return false;
      if (filters.bathrooms && property.bathrooms < Number(filters.bathrooms)) return false;
      return true;
    });
    return list.sort((a, b) => {
      if (sort === "priceAsc") return a.price - b.price;
      if (sort === "priceDesc") return b.price - a.price;
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
  }, [filters, sort]);

  const handleMarkerSelect = useCallback((id) => setSelectedId(id), []);
  const handleHover = useCallback((id) => setSelectedId(id), []);

  const fieldClass =
    "min-h-12 w-full rounded-sm border border-stone bg-white px-3.5 text-sm text-navy focus:border-bronze focus:outline-none";
  const labelClass = "block text-xs font-medium text-ink/60 mb-1.5";

  return (
    <main id="main" className="pt-[72px]">
      <div className="border-b border-stone bg-white">
        <div className="mx-auto max-w-[1280px] px-5 py-10 md:px-8 md:py-14">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-bronze-dark">
            Vantage · {t("nav.properties")}
          </p>
          <h1 className="heading-font mt-2 text-4xl text-navy md:text-5xl">
            {t("properties.title")}
          </h1>
          <p className="mt-3 text-ink/65">{t("properties.subtitle")}</p>
        </div>
      </div>

      <div className="mx-auto max-w-[1280px] px-5 py-8 md:px-8 md:py-10">
        <button
          type="button"
          onClick={() => setFiltersOpen((value) => !value)}
          aria-expanded={filtersOpen}
          aria-controls="filters-panel"
          className="flex min-h-12 w-full items-center justify-between rounded-sm border border-stone bg-white px-4 text-sm font-medium text-navy lg:hidden"
        >
          <span className="inline-flex items-center gap-2">
            <SlidersIcon size={18} />
            {t("properties.filters")}
          </span>
          <ChevronDown
            size={18}
            className={filtersOpen ? "rotate-180 transition-transform" : "transition-transform"}
          />
        </button>

        <AnimatePresence initial={false}>
          {filtersOpen && (
            <motion.div
              id="filters-panel"
              key="filters"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              style={{ overflow: "hidden" }}
              className="lg:!h-auto lg:overflow-visible"
            >
              <div className="mt-4 grid gap-4 rounded-lg border border-stone bg-white p-4 sm:grid-cols-2 md:grid-cols-4 lg:mt-0 lg:grid-cols-7">
                <label>
                  <span className={labelClass}>{t("properties.status")}</span>
                  <select
                    className={fieldClass}
                    value={filters.status}
                    onChange={(e) => update("status", e.target.value)}
                  >
                    <option value="">{t("properties.any")}</option>
                    {Object.keys(LABELS.status).map((key) => (
                      <option key={key} value={key}>{l("status", key)}</option>
                    ))}
                  </select>
                </label>
                <label>
                  <span className={labelClass}>{t("properties.type")}</span>
                  <select
                    className={fieldClass}
                    value={filters.type}
                    onChange={(e) => update("type", e.target.value)}
                  >
                    <option value="">{t("properties.any")}</option>
                    {Object.keys(LABELS.type).map((key) => (
                      <option key={key} value={key}>{l("type", key)}</option>
                    ))}
                  </select>
                </label>
                <label>
                  <span className={labelClass}>{t("properties.zone")}</span>
                  <select
                    className={fieldClass}
                    value={filters.zone}
                    onChange={(e) => update("zone", e.target.value)}
                  >
                    <option value="">{t("properties.any")}</option>
                    {Object.keys(LABELS.zone).map((key) => (
                      <option key={key} value={key}>{l("zone", key)}</option>
                    ))}
                  </select>
                </label>
                <label>
                  <span className={labelClass}>{t("properties.minPrice")}</span>
                  <input
                    type="number"
                    inputMode="numeric"
                    min="0"
                    className={`${fieldClass} num`}
                    value={filters.minPrice}
                    onChange={(e) => update("minPrice", e.target.value)}
                  />
                </label>
                <label>
                  <span className={labelClass}>{t("properties.maxPrice")}</span>
                  <input
                    type="number"
                    inputMode="numeric"
                    min="0"
                    className={`${fieldClass} num`}
                    value={filters.maxPrice}
                    onChange={(e) => update("maxPrice", e.target.value)}
                  />
                </label>
                <label>
                  <span className={labelClass}>{t("properties.bedrooms")}</span>
                  <select
                    className={fieldClass}
                    value={filters.bedrooms}
                    onChange={(e) => update("bedrooms", e.target.value)}
                  >
                    <option value="">{t("properties.any")}</option>
                    {[1, 2, 3, 4].map((value) => (
                      <option key={value} value={value}>{value}+</option>
                    ))}
                  </select>
                </label>
                <label>
                  <span className={labelClass}>{t("properties.bathrooms")}</span>
                  <select
                    className={fieldClass}
                    value={filters.bathrooms}
                    onChange={(e) => update("bathrooms", e.target.value)}
                  >
                    <option value="">{t("properties.any")}</option>
                    {[1, 2, 3, 4].map((value) => (
                      <option key={value} value={value}>{value}+</option>
                    ))}
                  </select>
                </label>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-ink/60" aria-live="polite">
            {results.length === 1
              ? t("properties.resultOne")
              : t("properties.results", { count: results.length })}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <label className="flex items-center gap-2 text-xs text-ink/60">
              <span className="sr-only">{t("properties.sort")}</span>
              <select
                className="min-h-11 rounded-sm border border-stone bg-white px-3 text-sm text-navy focus:border-bronze focus:outline-none"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="newest">{t("properties.sortNewest")}</option>
                <option value="priceAsc">{t("properties.sortAsc")}</option>
                <option value="priceDesc">{t("properties.sortDesc")}</option>
              </select>
            </label>
            <div className="flex rounded-sm border border-stone bg-white p-1" role="group" aria-label={t("properties.grid")}>
              <button
                type="button"
                onClick={() => setView("grid")}
                aria-pressed={view === "grid"}
                className={`flex min-h-10 items-center gap-2 rounded-sm px-3 text-xs font-medium ${
                  view === "grid" ? "bg-navy text-cream" : "text-ink/70"
                }`}
              >
                <GridIcon size={16} />
                <span className="hidden sm:inline">{t("properties.grid")}</span>
              </button>
              <button
                type="button"
                onClick={() => setView("map")}
                aria-pressed={view === "map"}
                className={`flex min-h-10 items-center gap-2 rounded-sm px-3 text-xs font-medium ${
                  view === "map" ? "bg-navy text-cream" : "text-ink/70"
                }`}
              >
                <MapIcon size={16} />
                <span className="hidden sm:inline">{t("properties.map")}</span>
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                setFilters(emptyFilters);
                setSelectedId(null);
              }}
              className="min-h-11 rounded-sm px-3 text-xs font-medium text-bronze-dark underline underline-offset-4"
            >
              {t("properties.reset")}
            </button>
          </div>
        </div>

        {view === "map" && results.length > 0 && (
          <div className="mt-6">
            <Suspense
              fallback={
                <div className="h-[420px] animate-pulse rounded-lg border border-stone bg-stone md:h-[620px]" />
              }
            >
              <PropertyMap
                properties={results}
                selectedId={selectedId}
                onSelect={handleMarkerSelect}
              />
            </Suspense>
            <p className="mt-2 text-xs text-ink/50">{t("properties.mapHint")}</p>
          </div>
        )}

        {results.length > 0 ? (
          <motion.div layout className="relative mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {results.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  shared
                  selected={selectedId === property.id}
                  onHover={handleHover}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="mt-8 rounded-lg border border-stone bg-white p-12 text-center">
            <h2 className="heading-font text-2xl text-navy">
              {t("properties.emptyTitle")}
            </h2>
            <p className="mt-2 text-sm text-ink/65">{t("properties.emptyText")}</p>
            <button
              type="button"
              onClick={() => setFilters(emptyFilters)}
              className="mt-6 min-h-12 rounded-sm bg-bronze px-6 text-sm font-semibold text-white hover:bg-bronze-dark"
            >
              {t("properties.reset")}
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
