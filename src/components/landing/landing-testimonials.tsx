import { landingContent } from "@/data/landing";
import { SectionHeading } from "@/components/landing/section-heading";
import { Container } from "@/components/landing/container";

export const LandingTestimonials = () => {
  return (
    <Container>
      <section className="flex flex-col gap-8 sm:gap-10">
        <SectionHeading
          eyebrow="Confianza"
          title="Relaciones basadas en resultados"
          description="Referencias de clientes que valoran la claridad y la estrategia."
        />
        <div className="grid gap-4 sm:gap-6 sm:grid-cols-2">
          {landingContent.testimonials.map((item, index) => (
            <article
              key={item.name}
              className="group relative overflow-hidden rounded-2xl border border-border bg-surface px-4 py-6 transition-all duration-300 sm:rounded-3xl sm:p-6 hover:border-secondary hover:shadow-lg hover:bg-surface/50"
              style={{
                transitionDelay: `${index * 75}ms`,
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="relative flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.3em] text-secondary">
                  Testimonio
                </span>
                <span className="text-xs text-muted transition-colors duration-300 group-hover:text-secondary">
                  Caso real
                </span>
              </div>
              <p className="relative mt-4 text-sm text-foreground transition-colors duration-300 group-hover:text-foreground">
                "{item.quote}"
              </p>
              <div className="relative mt-6 pt-4 border-t border-border">
                <p className="text-sm font-semibold text-primary transition-colors duration-300 group-hover:text-secondary">
                  {item.name}
                </p>
                <p className="text-xs text-muted transition-colors duration-300 group-hover:text-foreground">
                  {item.role}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </Container>
  );
};
