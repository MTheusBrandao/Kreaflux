import { useReveal } from "@/hooks/useReveal";
import { Quote } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";

type Testimonial = {
  name: string;
  business: string;
  text: string;
  initials: string;
  color: string;
};

const items: Testimonial[] = [
  {
    name: "Marina Souza",
    business: "Studio Marina Estética",
    text: "A Kreaflux entregou meu site em uma semana, exatamente como prometido. O resultado superou minhas expectativas.",
    initials: "MS",
    color: "hsl(246 45% 37%)",
  },
  {
    name: "Rafael Lima",
    business: "Lima Contabilidade",
    text: "Profissionais excelentes. Cuidaram de tudo, desde o design até a hospedagem. Hoje tenho um site moderno que transmite credibilidade.",
    initials: "RL",
    color: "hsl(245 43% 50%)",
  },
  {
    name: "Camila Ferreira",
    business: "Doce Encanto Bolos",
    text: "Adorei o atendimento, sempre muito atenciosos. O site ficou lindo e fácil de usar. Recomendo de olhos fechados!",
    initials: "CF",
    color: "hsl(245 60% 67%)",
  },
];

const Testimonials = () => {
  const { t } = useLocale();
  const ref = useReveal<HTMLDivElement>();
  return (
    <section className="section-padding bg-secondary">
      <div className="container-custom">
        <div ref={ref} className="reveal text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            {t.testimonials.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold text-foreground">
            {t.testimonials.title}
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <TestimonialCard key={item.name} item={item} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  );
};

const TestimonialCard = ({ item, delay }: { item: Testimonial; delay: number }) => {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className="reveal bg-background rounded-2xl p-7 shadow-card hover:shadow-soft transition-all duration-300 flex flex-col"
    >
      <Quote className="h-8 w-8 text-primary/20 mb-4" />
      <p className="text-foreground/80 leading-relaxed flex-1">"{item.text}"</p>
      <div className="mt-6 flex items-center gap-3">
        <div
          className="h-12 w-12 rounded-full flex items-center justify-center text-white font-display font-bold"
          style={{ backgroundColor: item.color }}
        >
          {item.initials}
        </div>
        <div>
          <div className="font-semibold text-foreground text-sm">{item.name}</div>
          <div className="text-xs text-muted-foreground">{item.business}</div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
