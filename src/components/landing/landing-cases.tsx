import { landingContent } from "@/data/landing";
import { SectionHeading } from "@/components/landing/section-heading";
import { Container } from "@/components/landing/container";

export const LandingCases = () => {
  return (
    <Container>
      <section id="casos" className="flex flex-col gap-8 sm:gap-10">
        <SectionHeading
          eyebrow="Casos"
          title="Impacto legal con foco en bienestar animal"
          description="Resultados recientes en litigios, acuerdos y programas públicos."
        />
        <div className="grid gap-4 sm:gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-surface px-4 py-6 transition-all duration-300 sm:rounded-3xl sm:p-6 hover:border-secondary hover:shadow-lg">
            <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-0 transition-opacity duration-300 hover:opacity-100" />
            <div className="relative flex flex-col gap-3">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-secondary">
                Metodologia
              </span>
              <h3 className="text-xl font-semibold text-primary sm:text-2xl">
                Estrategia legal con enfoque restaurativo
              </h3>
              <p className="text-sm text-muted">
                Cada caso se aborda con evidencia veterinaria, coordinación con
                autoridades y planes de reparación para comunidades y animales.
              </p>
            </div>
            <div className="relative mt-6 flex flex-col gap-4 text-sm text-foreground">
              <div className="flex items-center justify-between border-b border-border pb-3 transition-colors duration-300 hover:border-secondary">
                <span>Diagnostico legal</span>
                <span className="font-semibold text-primary">72 horas</span>
              </div>
              <div className="flex items-center justify-between border-b border-border pb-3 transition-colors duration-300 hover:border-secondary">
                <span>Plan de medidas</span>
                <span className="font-semibold text-primary">Personalizado</span>
              </div>
              <div className="flex items-center justify-between transition-colors duration-300 hover:border-secondary">
                <span>Seguimiento</span>
                <span className="font-semibold text-primary">
                  Reportes mensuales
                </span>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-surface px-4 py-6 sm:rounded-3xl sm:p-6">
            <div className="flex flex-col gap-6">
              {landingContent.cases.map((item, index) => (
                <div
                  key={item.title}
                  className="group flex gap-4 transition-all duration-300"
                  style={{
                    transitionDelay: `${index * 50}ms`,
                  }}
                >
                  <div className="flex flex-col items-center">
                    <div className="h-3 w-3 rounded-full bg-secondary transition-all duration-300 group-hover:scale-125" />
                    <div className="mt-2 h-full w-px bg-border transition-colors duration-300 group-hover:bg-secondary" />
                  </div>
                  <div className="flex flex-1 flex-col gap-3 pb-4 transition-all duration-300 group-hover:translate-x-1">
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                      <span className="text-xs font-semibold uppercase tracking-[0.3em] text-secondary">
                        {item.year}
                      </span>
                      <span className="text-sm font-semibold text-primary transition-colors duration-300 group-hover:text-secondary">
                        {item.title}
                      </span>
                    </div>
                    <p className="text-xs text-muted transition-colors duration-300 sm:text-sm group-hover:text-foreground">
                      {item.summary}
                    </p>
                    <p className="text-xs text-foreground transition-colors duration-300 sm:text-sm group-hover:text-primary">
                      {item.outcome}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Container>
  );
};
