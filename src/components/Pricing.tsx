import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";
import { useLocale } from "@/context/LocaleContext";

type Plan = {
  name: string;
  setup: string;
  monthly: string;
  features: readonly string[];
  highlight?: boolean;
};

const Pricing = () => {
  const { t } = useLocale();
  const ref = useReveal<HTMLDivElement>();

  const plans: Plan[] = [
    { name: t.pricing.p1Name, setup: t.pricing.p1Setup, monthly: t.pricing.p1Monthly, features: t.pricing.p1F },
    { name: t.pricing.p2Name, setup: t.pricing.p2Setup, monthly: t.pricing.p2Monthly, features: t.pricing.p2F, highlight: true },
    { name: t.pricing.p3Name, setup: t.pricing.p3Setup, monthly: t.pricing.p3Monthly, features: t.pricing.p3F },
  ];

  return (
    <section id="planos" className="section-padding bg-background">
      <div className="container-custom">
        <div ref={ref} className="reveal text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            {t.pricing.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold text-foreground">
            {t.pricing.title}
          </h2>
          <p className="mt-4 text-muted-foreground">{t.pricing.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {plans.map((plan, i) => (
            <PlanCard key={plan.name} plan={plan} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  );
};

const PlanCard = ({ plan, delay }: { plan: Plan; delay: number }) => {
  const { t } = useLocale();
  const ref = useReveal<HTMLDivElement>();
  const isHighlight = plan.highlight;
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal relative rounded-2xl p-8 flex flex-col transition-all duration-300 ${
        isHighlight
          ? "bg-primary text-primary-foreground shadow-cta md:-translate-y-4"
          : "bg-background border border-border shadow-card hover:shadow-soft"
      }`}
    >
      {isHighlight && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
          {t.pricing.badge}
        </span>
      )}

      <h3 className={`font-display text-2xl font-bold ${isHighlight ? "text-primary-foreground" : "text-foreground"}`}>
        {plan.name}
      </h3>

      <div className="mt-6">
        <div className={`text-sm ${isHighlight ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
          {t.pricing.setup}
        </div>
        <div className={`font-display text-4xl font-bold ${isHighlight ? "text-primary-foreground" : "text-primary"}`}>
          {plan.setup}
        </div>
        <div className={`mt-3 text-sm ${isHighlight ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
          + <span className="font-semibold">{plan.monthly}</span> {t.pricing.perMonth}
        </div>
      </div>

      <ul className="mt-8 space-y-3 flex-1">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-sm">
            <Check className={`h-5 w-5 shrink-0 mt-0.5 ${isHighlight ? "text-accent" : "text-primary"}`} />
            <span className={isHighlight ? "text-primary-foreground/90" : "text-foreground/80"}>{f}</span>
          </li>
        ))}
      </ul>

      <Button asChild variant={isHighlight ? "secondary" : "hero"} className="mt-8 w-full" size="lg">
        <a href="#contato">{t.pricing.cta}</a>
      </Button>
    </div>
  );
};

export default Pricing;
