import { useEffect, useState } from "react";
import {
  IMAGE_EXTENSIONS,
  MEDIA_SLOTS,
  TOTAL_IMAGES,
  imagePath,
} from "../data/images";
import { mediaExists } from "../lib/media";
import { useSeo } from "../lib/format";
import { useLanguage } from "../lib/i18n";

async function slotExists(slot) {
  if (slot.type === "video") {
    return mediaExists(imagePath(slot, ".mp4"), "video/");
  }
  for (const extension of IMAGE_EXTENSIONS) {
    if (await mediaExists(imagePath(slot, extension), "image/")) return true;
  }
  return false;
}

export default function Photos() {
  const { t } = useLanguage();
  const [statuses, setStatuses] = useState([]);
  useSeo(t("photos.title"), t("photos.note"));

  useEffect(() => {
    let active = true;
    Promise.all(MEDIA_SLOTS.map(slotExists)).then((values) => {
      if (active) setStatuses(values);
    });
    return () => {
      active = false;
    };
  }, []);

  if (!import.meta.env.DEV) {
    return (
      <main id="main" className="pt-[72px]">
        <p className="p-8">{t("photos.devOnly")}</p>
      </main>
    );
  }

  const ready = statuses.filter(
    (value, index) => value && MEDIA_SLOTS[index].type !== "video",
  ).length;

  return (
    <main id="main" className="min-h-dvh pt-[72px]">
      <div className="mx-auto max-w-4xl px-5 py-12 md:px-8">
        <h1 className="heading-font text-4xl text-navy">{t("photos.title")}</h1>
        <p className="mt-2 text-sm text-ink/60">{t("photos.note")}</p>
        <p className="mt-6 rounded-lg border border-stone bg-white p-5 text-lg font-semibold text-navy">
          {t("photos.count", { ready, total: TOTAL_IMAGES })}
        </p>
        <ul className="mt-6 divide-y divide-stone overflow-hidden rounded-lg border border-stone bg-white">
          {MEDIA_SLOTS.map((slot, index) => (
            <li key={slot.file} className="flex flex-wrap items-center gap-x-4 gap-y-1 p-4">
              <span
                className={`inline-block h-2.5 w-2.5 shrink-0 rounded-full ${
                  statuses[index] ? "bg-bronze" : "bg-stone"
                }`}
                aria-hidden="true"
              />
              {slot.type === "video" && statuses[index] && (
                <video
                  src={imagePath(slot, ".mp4")}
                  muted
                  loop
                  playsInline
                  autoPlay
                  preload="metadata"
                  aria-hidden="true"
                  tabIndex={-1}
                  className="h-14 w-24 shrink-0 rounded border border-stone bg-navy object-cover"
                />
              )}
              <span dir="ltr" className="font-mono text-sm text-navy">
                {slot.file}
                {slot.type === "video" ? ".mp4" : ".webp"}
              </span>
              {slot.type === "video" && (
                <span className="rounded bg-stone px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-bronze-dark">
                  {t("photos.video")}
                </span>
              )}
              <span className="ms-auto text-xs text-ink/55">
                {statuses[index] === undefined
                  ? "…"
                  : statuses[index]
                    ? t("photos.ready")
                    : t("photos.missing")}
              </span>
              <span dir="ltr" className="font-mono text-[11px] text-ink/45">
                {t("photos.ratio")} {slot.ratio}
                {slot.type === "video"
                  ? ` · ${t("photos.duration")} ${slot.duration} · ≤ 8 Mo`
                  : ` · ${t("photos.width")} ${slot.width}px`}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
