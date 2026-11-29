import { useId, useState } from "react";
import { motion } from "motion/react";
import { SearchIcon } from "./Icons";
import { LABELS } from "../data/site";
import { useLanguage } from "../lib/i18n";
import { navigate } from "../lib/router";

export default function SearchBar() {
  const { t, l } = useLanguage();
  const [status, setStatus] = useState("sale");
  const [type, setType] = useState("");
  const [zone, setZone] = useState("");
  const [budget, setBudget] = useState("");
  const id = useId();

  const budgets =
    status === "sale" ? [500000, 1000000, 2000000] : [3000, 5000, 10000];

  const submit = (event) => {
    event.preventDefault();
    const params = new URLSearchParams({ status });
    if (type) params.set("type", type);
    if (zone) params.set("zone", zone);
    if (budget) params.set("maxPrice", budget);
    navigate(`/biens?${params.toString()}`);
  };

  const fieldClass =
    "min-h-12 w-full rounded-sm border border-stone bg-white px-3.5 text-sm text-navy focus:border-bronze focus:outline-none";

  return (
    <form
      onSubmit={submit}
      className="rounded-lg border border-white/15 bg-cream/95 p-4 text-navy shadow-soft backdrop-blur-md sm:p-5"
      aria-label={t("hero.searchTitle")}
    >
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex rounded-sm border border-stone bg-white p-1" role="group" aria-label={t("properties.status")}>
          {["sale", "rent"].map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={status === value}
              onClick={() => {
                setStatus(value);
                setBudget("");
              }}
              className={`relative min-h-10 rounded-sm px-5 text-sm font-medium transition-colors ${
                status === value ? "text-cream" : "text-ink/70"
              }`}
            >
              {status === value && (
                <motion.span
                  layoutId={`${id}-status`}
                  className="absolute inset-0 rounded-sm bg-navy"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative z-10">{l("status", value)}</span>
            </button>
          ))}
        </div>
        <p className="ms-auto hidden text-sm text-ink/60 lg:block">
          {t("hero.searchTitle")}
        </p>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-ink/60">
            {t("hero.type")}
          </span>
          <select className={fieldClass} value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">{t("hero.anyType")}</option>
            {Object.keys(LABELS.type).map((key) => (
              <option key={key} value={key}>{l("type", key)}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-ink/60">
            {t("hero.zone")}
          </span>
          <select className={fieldClass} value={zone} onChange={(e) => setZone(e.target.value)}>
            <option value="">{t("hero.anyZone")}</option>
            {Object.keys(LABELS.zone).map((key) => (
              <option key={key} value={key}>{l("zone", key)}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-medium text-ink/60">
            {t("hero.budget")}
          </span>
          <select className={fieldClass} value={budget} onChange={(e) => setBudget(e.target.value)}>
            <option value="">{t("hero.anyBudget")}</option>
            {budgets.map((value) => (
              <option key={value} value={value}>
                <span dir="ltr">
                  {new Intl.NumberFormat("en-US").format(value)} OMR
                </span>
              </option>
            ))}
          </select>
        </label>
        <button
          type="submit"
          className="flex min-h-12 items-center justify-center gap-2 self-end rounded-sm bg-bronze px-6 text-sm font-semibold text-white transition-colors hover:bg-bronze-dark"
        >
          <SearchIcon size={18} />
          {t("hero.search")}
        </button>
      </div>
    </form>
  );
}
