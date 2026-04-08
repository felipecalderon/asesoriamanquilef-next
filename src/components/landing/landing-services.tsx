import { landingContent } from "@/data/landing";
import { SectionHeading } from "@/components/landing/section-heading";
import { Container } from "@/components/landing/container";

export const LandingServices = () => {
  return (
    <Container>
      <section id="servicios" className="flex flex-col gap-8 sm:gap-10">
        <SectionHeading
          eyebrow="Servicios"
          title="Soluciones legales con foco en resultados"
          description="Servicios diseñados para mitigar riesgos y fortalecer decisiones críticas."
        />
        <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
          {landingContent.services.map((service, index) => (
            <article
              key={service.title}
              className="group relative overflow-hidden rounded-2xl border border-border bg-surface px-4 py-6 transition-all duration-300 sm:rounded-3xl sm:p-6 hover:border-secondary hover:shadow-lg hover:-translate-y-1"
              style={{
                transitionDelay: `${index * 75}ms`,
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-accent/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="relative flex items-center justify-between gap-4">
                <h3 className="text-lg font-semibold text-primary transition-colors duration-300 sm:text-xl group-hover:text-secondary">
                  {service.title}
                </h3>
                <span className="h-9 w-9 flex-shrink-0 rounded-full bg-highlight-strong/60 transition-all duration-300 sm:h-10 sm:w-10 group-hover:scale-110 group-hover:bg-secondary" />
              </div>
              <p className="relative mt-4 text-sm text-muted transition-colors duration-300 group-hover:text-foreground">
                {service.description}
              </p>
              <div className="relative mt-6 h-1 w-full rounded-full bg-highlight">
                <div className="h-1 w-2/3 rounded-full bg-secondary transition-all duration-500 group-hover:w-full" />
              </div>
            </article>
          ))}
        </div>
      </section>
    </Container>
  );
};
