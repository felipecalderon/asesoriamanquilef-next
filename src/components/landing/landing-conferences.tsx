import { landingContent } from "@/data/landing";
import { SectionHeading } from "@/components/landing/section-heading";
import { Container } from "@/components/landing/container";

export const LandingConferences = () => {
  return (
    <Container>
      <section id="congresos" className="flex flex-col gap-8 sm:gap-10">
        <SectionHeading
          eyebrow="Congresos y Seminarios"
          title="Presencia nacional e internacional"
          description="Participaciones recientes en congresos, seminarios y foros especializados."
        />
        <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {landingContent.conferences.map((item, index) => (
            <article
              key={item.title}
              className="group relative overflow-hidden rounded-2xl border border-border bg-surface px-4 py-6 transition-all duration-300 sm:rounded-3xl sm:p-6 hover:border-secondary hover:shadow-lg hover:-translate-y-1"
              style={{
                transitionDelay: `${index * 75}ms`,
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <p className="relative text-xs uppercase tracking-[0.3em] text-secondary transition-colors duration-300 group-hover:text-secondary">
                {item.year}
              </p>
              <h3 className="relative mt-3 text-base font-semibold text-primary transition-colors duration-300 sm:mt-4 sm:text-lg group-hover:text-secondary">
                {item.title}
              </h3>
              <p className="relative mt-2 text-xs text-muted transition-colors duration-300 sm:mt-3 sm:text-sm group-hover:text-foreground">
                {item.event}
              </p>
              <p className="relative mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-secondary transition-colors duration-300 sm:mt-4 group-hover:text-secondary">
                {item.location}
              </p>
            </article>
          ))}
        </div>
      </section>
    </Container>
  );
};
