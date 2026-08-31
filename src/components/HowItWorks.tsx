import { useReveal } from "@/hooks/useReveal";
import { useLocale } from "@/context/LocaleContext";

const HowItWorks = () => {
  const { t } = useLocale();
  const ref = useReveal<HTMLDivElement>();

  const steps = [
    { n: "01", title: t.howItWorks.s1Title, desc: t.howItWorks.s1Desc },
    { n: "02", title: t.howItWorks.s2Title, desc: t.howItWorks.s2Desc },
    { n: "03", title: t.howItWorks.s3Title, desc: t.howItWorks.s3Desc },
  ];

  return (
    <section id="como-funciona" className="section-padding bg-background">
      <div className="container-custom">
        <div ref={ref} className="reveal text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            {t.howItWorks.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold text-foreground">
            {t.howItWorks.title}
          </h2>
          <p className="mt-4 text-muted-foreground">{t.howItWorks.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {steps.map((s, i) => (
            <StepCard key={s.n} step={s} delay={i * 120} />
          ))}
        </div>
      </div>
    </section>
  );
};

const StepCard = ({ step, delay }: { step: { n: string; title: string; desc: string }; delay: number }) => {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className="reveal relative p-8 rounded-2xl border border-border bg-background hover:border-primary/30 transition-colors"
    >
      <div className="font-display text-6xl font-bold text-primary/10 leading-none mb-4">
        {step.n}
      </div>
      <h3 className="font-display text-xl font-semibold text-foreground mb-2">
        {step.title}
      </h3>
      <p className="text-muted-foreground leading-relaxed">{step.desc}</p>
    </div>
  );
};

export default HowItWorks;
