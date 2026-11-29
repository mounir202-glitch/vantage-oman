import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  DEFAULT_LANGUAGE,
  LANGUAGES,
  label as labelFromData,
  translate,
} from "../data/site";

const STORAGE_KEY = "vantage-language";
const LanguageContext = createContext(null);

function initialLanguage() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (LANGUAGES.includes(saved)) return saved;
  } catch {
    return DEFAULT_LANGUAGE;
  }
  return DEFAULT_LANGUAGE;
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(initialLanguage);
  const isRtl = language === "ar";
  const dir = isRtl ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = dir;
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {}
  }, [language, dir]);

  const toggleLanguage = useCallback(() => {
    setLanguage((current) => (current === "en" ? "ar" : "en"));
  }, []);

  const value = useMemo(
    () => ({
      language,
      dir,
      isRtl,
      setLanguage,
      toggleLanguage,
      t: (key, variables) => translate(language, key, variables),
      l: (group, key) => labelFromData(group, key, language),
      localize: (object) => object?.[language] ?? object?.en ?? "",
      otherLanguage: isRtl ? "English" : "العربية",
    }),
    [language, dir, isRtl, toggleLanguage],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}

export function useDirection() {
  return useLanguage().isRtl ? -1 : 1;
}
