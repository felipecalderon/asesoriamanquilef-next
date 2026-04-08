import { landingContent } from "@/data/landing";
import { Container } from "@/components/landing/container";
import { ImagePlaceholder } from "@/components/landing/image-placeholder";

export const LandingHero = () => {
  return (
    <Container>
      <section className="grid gap-8 pb-12 pt-8 sm:gap-10 sm:pb-16 sm:pt-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:pb-20 lg:pt-16">
        <div className="flex flex-col gap-6 sm:gap-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-muted sm:gap-3">
            <span>{landingContent.location}</span>
            <span className="h-1 w-1 rounded-full bg-secondary" />
            <span>{landingContent.availability}</span>
          </div>
          <div className="flex flex-col gap-4 sm:gap-5">
            <h1 className="font-serif text-4xl font-semibold text-primary sm:text-5xl lg:text-6xl">
              {landingContent.title}
            </h1>
            <p className="max-w-xl text-base text-muted sm:text-lg">
              {landingContent.summary}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {[
              "Derecho de familia",
              "Derecho animal",
              "Compliance preventivo",
              "Divorcios y acuerdos",
            ].map((label) => (
              <span
                key={label}
                className="transform rounded-full border border-border bg-surface px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary transition-all duration-300 sm:px-4 sm:py-2 hover:border-secondary hover:bg-secondary/10 hover:shadow-md hover:scale-105"
              >
                {label}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 sm:gap-4">
            <a
              href={landingContent.primaryCta.href}
              className="group rounded-full bg-primary px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground transition-all duration-300 sm:px-6 sm:py-3 sm:text-sm hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/25"
            >
              {landingContent.primaryCta.label}
            </a>
            <a
              href={landingContent.secondaryCta.href}
              className="rounded-full border border-border px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary transition-all duration-300 sm:px-6 sm:py-3 sm:text-sm hover:border-secondary hover:bg-secondary/5 hover:text-secondary hover:shadow-md"
            >
              {landingContent.secondaryCta.label}
            </a>
          </div>
        </div>
        <div className="relative hidden overflow-hidden rounded-2xl border border-border bg-surface p-6 shadow-[0_25px_70px_-30px_rgba(27,59,95,0.4)] transition-all duration-500 hover:shadow-[0_40px_90px_-25px_rgba(27,59,95,0.5)] lg:flex lg:flex-col lg:rounded-3xl lg:p-8">
          <div className="absolute -right-24 -top-24 h-48 w-48 rounded-full bg-accent/20 blur-3xl transition-all duration-500" />
          <div className="absolute -bottom-20 -left-20 h-44 w-44 rounded-full bg-secondary/20 blur-3xl transition-all duration-500" />
          <div className="flex flex-col gap-6">
            <ImagePlaceholder label="Perfil profesional" className="aspect-[3/4]" />
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-secondary">
                Enfoque Legal
              </span>
              <h3 className="mt-3 text-xl font-semibold text-primary sm:text-2xl">
                Derecho animal con mirada humana.
              </h3>
            </div>
            <p className="text-sm text-muted">
              Trabajo con un método estructurado que combina análisis jurídico,
              evidencia veterinaria y comunicación clara para proteger a los
              animales y a quienes los cuidan.
            </p>
            <div className="grid gap-4 text-sm text-foreground">
              <div className="flex items-center justify-between border-b border-border pb-3 transition-colors duration-300 hover:border-secondary">
                <span>Evaluación legal</span>
                <span className="font-semibold text-primary">48 horas</span>
              </div>
              <div className="flex items-center justify-between border-b border-border pb-3 transition-colors duration-300 hover:border-secondary">
                <span>Plan de acción</span>
                <span className="font-semibold text-primary">Personalizado</span>
              </div>
              <div className="flex items-center justify-between transition-colors duration-300 hover:border-secondary">
                <span>Atención</span>
                <span className="font-semibold text-primary">Presencial y remota</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Container>
  );
};
