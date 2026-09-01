import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";
import { useLocale } from "@/context/LocaleContext";
import patricia from "@/assets/portfolio_patricia.jpg";
import brecho from "@/assets/portfolio_brecho.jpg";
import petala from "@/assets/portfolio_petala.png";

const projects = [
  { img: patricia, name: "Patricia Dias Arquitetura", tag: "Arquitetura", desc: "Site institucional para uma arquiteta.", view: "https://patriciadiasarquiteta.com" },
  { img: brecho, name: "Atelier Marisol", tag: "Brechó", desc: "Site para um brechó com peças de alto padrão.", view: "https://lp-curadoria-pvueq.ondigitalocean.app/" },
  { img: petala, name: "Pétala", tag: "Clinica", desc: "Site para uma clinica de estética.", view: "https://demo-clinica-5rccx.ondigitalocean.app/" },
];

const Portfolio = () => {
  const { t } = useLocale();
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="portfolio" className="section-padding bg-secondary">
      <div className="container-custom">
        <div ref={ref} className="reveal flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">
              {t.portfolio.eyebrow}
            </span>
            <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold text-foreground">
              {t.portfolio.title}
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md">{t.portfolio.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {projects.map((p, i) => (
            <ProjectCard key={p.name} project={p} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ProjectCard = ({
  project,
  delay,
}: {
  project: typeof projects[number];
  delay: number;
}) => {
  const { t } = useLocale();
  const ref = useReveal<HTMLDivElement>();
  
  const handleViewProject = () => {
    window.open(project.view, "_blank");
  };

  return (
    <article
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className="reveal group bg-background rounded-2xl overflow-hidden shadow-card hover:shadow-soft transition-all duration-300 flex flex-col"
    >
      <div className="aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={project.img}
          alt={project.name}
          loading="lazy"
          width={1024}
          height={768}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-6 flex flex-col flex-1">
        <span className="inline-block self-start text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full mb-3">
          {project.tag}
        </span>
        <h3 className="font-display text-lg font-semibold text-foreground">{project.name}</h3>
        <p className="mt-2 text-sm text-muted-foreground flex-1">{project.desc}</p>
        <Button onClick={handleViewProject} variant="ghost" size="sm" className="mt-5 self-start text-primary hover:text-primary hover:bg-primary/10 -ml-3">
          {t.portfolio.view} <ArrowUpRight className="ml-1" />
        </Button>
      </div>
    </article>
  );
};

export default Portfolio;
