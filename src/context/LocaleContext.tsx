import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { translations, type Locale, type TranslationShape } from "@/translations";
import { detectLanguage } from "@/hooks/useLanguageDetection";

type LocaleContextValue = {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: TranslationShape;
  isDetecting: boolean;
};

const LocaleContext = createContext<LocaleContextValue | undefined>(undefined);

const STORAGE_KEY = "kreaflux_locale";
const VALID: Locale[] = ["pt", "en", "de", "fr", "it"];

const isValidLocale = (v: unknown): v is Locale =>
  typeof v === "string" && (VALID as string[]).includes(v);

export const LocaleProvider = ({ 
  children, 
  enableIPGeolocation = true 
}: { 
  children: ReactNode;
  enableIPGeolocation?: boolean;
}) => {
  const [locale, setLocaleState] = useState<Locale>("pt");
  const [isDetecting, setIsDetecting] = useState(true);

  const setLocale = (l: Locale) => {
    setLocaleState(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {}
  };

  useEffect(() => {
    const initializeLocale = async () => {
      setIsDetecting(true);
      try {
        // Tentar ler do localStorage
        let savedLocale: Locale | null = null;
        try {
          const saved = localStorage.getItem(STORAGE_KEY);
          if (isValidLocale(saved)) {
            savedLocale = saved;
          }
        } catch {}

        // Usar estratégia completa de detecção
        const detectedLocale = await detectLanguage(
          savedLocale,
          enableIPGeolocation
        );
        setLocaleState(detectedLocale);
      } catch (error) {
        console.error("Failed to detect language:", error);
        setLocaleState("pt");
      } finally {
        setIsDetecting(false);
      }
    };

    initializeLocale();
  }, [enableIPGeolocation]);

  return (
    <LocaleContext.Provider 
      value={{ locale, setLocale, t: translations[locale], isDetecting }}
    >
      {children}
    </LocaleContext.Provider>
  );
};

export const useLocale = () => {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used inside LocaleProvider");
  return ctx;
};
