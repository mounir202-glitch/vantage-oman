import { useLanguage } from "../lib/i18n";

export default function Logo({ light = false, compact = false, href = "#/" }) {
  const { language, t } = useLanguage();
  const color = light ? "#F7F6F2" : "#0B1F33";
  const accent = "#B08D57";

  return (
    <a
      href={href}
      className="inline-flex shrink-0 items-center gap-3 rounded-sm"
      aria-label={`${t("nav.home")} — Vantage`}
    >
      <svg
        width={compact ? 30 : 36}
        height={compact ? 30 : 36}
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M8 12 24 39 40 12"
          stroke={accent}
          strokeWidth="2.6"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <path d="M16 12h16" stroke={color} strokeWidth="1.4" opacity="0.7" />
        <circle cx="24" cy="10" r="2" fill={accent} />
      </svg>
      {language === "ar" ? (
        <svg
          width={compact ? 92 : 112}
          height={compact ? 28 : 34}
          viewBox="0 0 140 40"
          role="img"
          aria-label="فانتيج"
        >
          <text
            x="138"
            y="29"
            fill={color}
            fontFamily="Amiri, serif"
            fontSize="25"
            textAnchor="end"
            direction="rtl"
          >
            فانتيج
          </text>
        </svg>
      ) : (
        <svg
          width={compact ? 116 : 142}
          height={compact ? 20 : 24}
          viewBox="0 0 200 34"
          role="img"
          aria-label="VANTAGE"
        >
          <text
            x="0"
            y="25"
            fill={color}
            fontFamily="Inter, system-ui, sans-serif"
            fontSize="25"
            fontWeight="600"
            letterSpacing="6.5"
          >
            VANTAGE
          </text>
        </svg>
      )}
    </a>
  );
}
