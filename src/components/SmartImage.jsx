import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { IMAGE_EXTENSIONS, imagePath } from "../data/images";
import { useLanguage } from "../lib/i18n";

export default function SmartImage({
  slot,
  alt,
  priority = false,
  className = "",
  imgClassName = "",
  layoutId,
}) {
  const { language } = useLanguage();
  const [extensionIndex, setExtensionIndex] = useState(0);
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setExtensionIndex(0);
    setFailed(false);
    setLoaded(false);
  }, [slot?.file]);

  if (!slot) return null;

  const alternative = alt ?? slot.alt?.[language] ?? slot.alt?.en ?? "";

  if (failed) {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-navy ${className}`}
        style={{ aspectRatio: slot.ratio }}
        role="img"
        aria-label={alternative}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(176,141,87,0.28),transparent_55%)]" />
        <svg
          viewBox="0 0 48 48"
          className="h-10 w-10 opacity-70"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M8 12 24 39 40 12"
            stroke="#B08D57"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
        {import.meta.env.DEV && (
          <div
            dir="ltr"
            className="absolute bottom-2 start-2 rounded bg-cream/95 px-2 py-1 text-left font-mono text-[10px] leading-tight text-navy"
          >
            <span className="block font-semibold">{slot.file}.webp</span>
            <span className="block">
              ratio {slot.ratio} · {slot.width}px recommended
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-stone ${className}`}
      style={{ aspectRatio: slot.ratio }}
    >
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-stone" aria-hidden="true" />
      )}
      <motion.img
        layoutId={layoutId}
        src={imagePath(slot, IMAGE_EXTENSIONS[extensionIndex])}
        alt={alternative}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : undefined}
        onLoad={() => setLoaded(true)}
        onError={() => {
          if (extensionIndex < IMAGE_EXTENSIONS.length - 1) {
            setExtensionIndex((current) => current + 1);
          } else {
            setFailed(true);
          }
        }}
        className={`relative h-full w-full object-cover ${loaded ? "opacity-100" : "opacity-0"} transition-opacity duration-500 ${imgClassName}`}
      />
    </div>
  );
}
