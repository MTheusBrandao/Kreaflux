import { useLocale } from "@/context/LocaleContext";
import type { Locale } from "@/translations";

const options: { code: Locale; flag: string; label: string }[] = [
  { code: "pt", flag: "🇧🇷", label: "PT" },
  { code: "en", flag: "🇺🇸", label: "EN" },
  { code: "de", flag: "🇨🇭", label: "DE" },
  { code: "fr", flag: "🇨🇭", label: "FR" },
  { code: "it", flag: "🇨🇭", label: "IT" },
];

const LanguageSwitcher = () => {
  const { locale, setLocale } = useLocale();
  return (
    <div className="flex items-center gap-1">
      {options.map((o) => {
        const active = locale === o.code;
        return (
          <button
            key={o.code}
            onClick={() => setLocale(o.code)}
            aria-label={`Switch language to ${o.label}`}
            aria-pressed={active}
            className={`inline-flex items-center gap-1 rounded-full transition-colors ${
              active
                ? "bg-primary text-primary-foreground border border-transparent"
                : "bg-transparent text-muted-foreground border border-border hover:text-primary"
            }`}
            style={{ fontSize: 11, padding: "3px 9px" }}
          >
            <span>{o.flag}</span>
            <span className="hidden md:inline font-medium">{o.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default LanguageSwitcher;
