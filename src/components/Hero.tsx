import { Button } from "@/components/ui/button";
import heroLaptop from "@/assets/hero-laptop.png";
import { useLocale } from "@/context/LocaleContext";

const Hero = () => {
  const { t } = useLocale();
  return (
    <section
      id="inicio"
      className="relative pt-28 md:pt-36 pb-20 md:pb-24 overflow-hidden"
    >
      <div aria-hidden className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-accent/10 blur-3xl" />
      <div aria-hidden className="absolute top-1/3 -left-40 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />

      <div className="container-custom relative grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <div className="animate-fade-in">
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-1.5 text-xs font-medium text-primary mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            {t.hero.badge}
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] text-foreground">
            {t.hero.titlePre}{" "}
            <span className="text-primary">{t.hero.titleHighlight}</span>.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed">
            {t.hero.subtitle}
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Button asChild variant="heroOutline" size="xl">
              <a href="#portfolio">{t.hero.ctaSecondary}</a>
            </Button>
            <Button asChild variant="hero" size="xl">
              <a
                href="https://wa.me/5561999999999"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.hero.ctaPrimary}
              </a>
            </Button>
          </div>

          <div className="mt-10 flex items-center gap-6 text-sm text-muted-foreground">
            <div className="flex -space-x-2">
              {["#3C3489", "#534AB7", "#7F77DD"].map((c) => (
                <div
                  key={c}
                  className="w-8 h-8 rounded-full border-2 border-background"
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
            <span>{t.hero.social}</span>
          </div>
        </div>

        <div className="relative animate-fade-in">
          <div className="relative animate-float">
            <img
              src={heroLaptop}
              alt="Kreaflux"
              width={1280}
              height={960}
              className="w-full h-auto drop-shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
