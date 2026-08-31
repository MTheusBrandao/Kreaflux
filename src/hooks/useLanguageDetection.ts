import { Locale } from "@/translations";

const SUPPORTED_LOCALES: Locale[] = ["pt", "en", "de", "fr", "it"];
const COUNTRY_TO_LOCALE: Record<string, Locale> = {
  BR: "pt", // Brasil
  PT: "pt", // Portugal
  AO: "pt", // Angola
  MZ: "pt", // Moçambique
  US: "en",
  GB: "en",
  IE: "en",
  AU: "en",
  CA: "en",
  NZ: "en",
  DE: "de",
  AT: "de",
  CH: "de", // Padrão para Suíça
  FR: "fr",
  BE: "fr",
  LU: "fr",
  IT: "it",
};

const BROWSER_LANG_TO_LOCALE: Record<string, Locale> = {
  pt: "pt",
  "pt-BR": "pt",
  "pt-PT": "pt",
  en: "en",
  "en-US": "en",
  "en-GB": "en",
  de: "de",
  "de-DE": "de",
  "de-AT": "de",
  "de-CH": "de",
  fr: "fr",
  "fr-FR": "fr",
  "fr-BE": "fr",
  "fr-CH": "fr",
  it: "it",
  "it-IT": "it",
  "it-CH": "it",
};

/**
 * Detecta o idioma preferido do navegador
 * Retorna um idioma do array navigator.languages se suportado
 */
export const detectBrowserLanguage = (): Locale | null => {
  // Verifica navigator.languages (array de preferências)
  if (navigator.languages?.length > 0) {
    for (const lang of navigator.languages) {
      if (BROWSER_LANG_TO_LOCALE[lang]) {
        return BROWSER_LANG_TO_LOCALE[lang];
      }
      // Tenta apenas o código do idioma (ex: "pt" de "pt-BR")
      const langCode = lang.split("-")[0];
      if (BROWSER_LANG_TO_LOCALE[langCode]) {
        return BROWSER_LANG_TO_LOCALE[langCode];
      }
    }
  }

  // Fallback para navigator.language (idioma único)
  if (navigator.language) {
    if (BROWSER_LANG_TO_LOCALE[navigator.language]) {
      return BROWSER_LANG_TO_LOCALE[navigator.language];
    }
    const langCode = navigator.language.split("-")[0];
    if (BROWSER_LANG_TO_LOCALE[langCode]) {
      return BROWSER_LANG_TO_LOCALE[langCode];
    }
  }

  return null;
};

/**
 * Detecta o país do usuário via geolocalização por IP
 * Usa a API ipapi.co (gratuita, até 30k requisições/mês)
 */
export const detectCountryByIP = async (): Promise<Locale | null> => {
  try {
    const response = await fetch("https://ipapi.co/json/", {
      method: "GET",
      headers: { Accept: "application/json" },
    });

    if (!response.ok) throw new Error("IP geolocation failed");

    const data = await response.json();
    const countryCode = data?.country_code?.toUpperCase();

    if (!countryCode) return null;

    // Primeiro tenta mapear direto do país
    if (COUNTRY_TO_LOCALE[countryCode]) {
      return COUNTRY_TO_LOCALE[countryCode];
    }

    // Para Suíça, tenta usar o idioma do IP
    if (countryCode === "CH" && data?.languages) {
      const languages = data.languages.split(",")[0];
      if (languages?.includes("de")) return "de";
      if (languages?.includes("fr")) return "fr";
      if (languages?.includes("it")) return "it";
    }

    return null;
  } catch (error) {
    console.debug("IP geolocation detection failed:", error);
    return null;
  }
};

/**
 * Estratégia de detecção completa de idioma
 * 1. Verificar localStorage
 * 2. Detectar idioma do navegador
 * 3. Geolocalização por IP (se habilitado)
 * 4. Fallback para português
 */
export const detectLanguage = async (
  savedLocale: Locale | null,
  enableIPGeolocation: boolean = true
): Promise<Locale> => {
  // 1. Se há preferência salva, usar
  if (savedLocale && SUPPORTED_LOCALES.includes(savedLocale)) {
    return savedLocale;
  }

  // 2. Tentar detectar do navegador (rápido, sem API)
  const browserLang = detectBrowserLanguage();
  if (browserLang) {
    return browserLang;
  }

  // 3. Se geolocalização por IP está habilitada, tentar
  if (enableIPGeolocation) {
    const ipLang = await detectCountryByIP();
    if (ipLang) {
      return ipLang;
    }
  }

  // 4. Fallback final
  return "pt";
};

/**
 * Obtém um mapa de países para idiomas (útil para debug/analytics)
 */
export const getLocaleStats = () => ({
  supportedLocales: SUPPORTED_LOCALES,
  browserLanguage: detectBrowserLanguage(),
  navigatorLanguage: navigator.language,
  navigatorLanguages: navigator.languages,
});
