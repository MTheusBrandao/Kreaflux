import { Rocket, Sparkles, Headset, Smile } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";
import { useLocale } from "@/context/LocaleContext";

const Features = () => {
  const { t } = useLocale();
  const ref = useReveal<HTMLDivElement>();

  const features = [
    { icon: Rocket, title: t.features.f1Title, desc: t.features.f1Desc },
    { icon: Sparkles, title: t.features.f2Title, desc: t.features.f2Desc },
    { icon: Headset, title: t.features.f3Title, desc: t.features.f3Desc },
    { icon: Smile, title: t.features.f4Title, desc: t.features.f4Desc },
  ];

  return (
    <section className="bg-secondary section-padding">
      <div className="container-custom">
        <div ref={ref} className="reveal text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            {t.features.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold text-foreground">
            {t.features.title}
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <FeatureCard key={f.title} delay={i * 80}>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-5">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                  {f.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </FeatureCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const FeatureCard = ({ children, delay }: { children: React.ReactNode; delay: number }) => {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className="reveal bg-background rounded-2xl p-7 shadow-card hover:shadow-soft hover:-translate-y-1 transition-all duration-300"
    >
      {children}
    </div>
  );
};

export default Features;
