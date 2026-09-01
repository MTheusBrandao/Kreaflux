import { Button } from "@/components/ui/button";
import { useReveal } from "@/hooks/useReveal";
import { useLocale } from "@/context/LocaleContext";

const FinalCTA = () => {
  const { t } = useLocale();
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="contato" className="bg-primary text-primary-foreground section-padding relative overflow-hidden">
      <div aria-hidden className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-primary-medium/40 blur-3xl" />
      <div aria-hidden className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-accent/30 blur-3xl" />

      <div ref={ref} className="reveal container-custom relative text-center max-w-3xl">
        <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight">
          {t.finalCTA.title}
        </h2>
        <p className="mt-6 text-lg text-primary-foreground/80 max-w-xl mx-auto">
          {t.finalCTA.subtitle}
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            asChild
            size="xl"
            className="bg-background text-primary hover:bg-background/90 shadow-cta"
          >
            <a
              href="https://wa.me/5561998935322"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.finalCTA.button}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
