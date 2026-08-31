import { Instagram, Mail } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";

const Footer = () => {
  const { t } = useLocale();
  const links = [
    { label: t.nav.home, href: "#inicio" },
    { label: t.nav.portfolio, href: "#portfolio" },
    { label: t.nav.pricing, href: "#planos" },
    { label: t.nav.contact, href: "#contato" },
  ];

  return (
    <footer className="bg-background border-t border-border py-14">
      <div className="container-custom">
        <div className="grid md:grid-cols-3 gap-10 items-start">
          <div>
            <a href="#inicio" className="font-display text-2xl font-bold">
              <span className="text-primary">K</span>
              <span className="text-primary-medium">rea</span>
              <span className="text-muted-foreground">flux</span>
            </a>
            <p className="mt-3 text-sm text-muted-foreground max-w-xs">
              {t.footer.tagline}
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2 md:justify-center">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-foreground/70 hover:text-primary transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-3 md:items-end text-sm">
            <a
              href="mailto:hello@kreaflux.com.br"
              className="inline-flex items-center gap-2 text-foreground/70 hover:text-primary transition-colors"
            >
              <Mail className="h-4 w-4" /> hello@kreaflux.com.br
            </a>
            <a
              href="https://instagram.com/kreaflux"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-foreground/70 hover:text-primary transition-colors"
            >
              <Instagram className="h-4 w-4" /> @kreaflux
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border text-center text-xs text-muted-foreground">
          {t.footer.rights}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
