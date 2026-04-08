import { landingContent } from "@/data/landing";
import { SectionHeading } from "@/components/landing/section-heading";
import { Container } from "@/components/landing/container";

export const LandingExperience = () => {
  return (
    <Container>
      <section id="experiencia" className="flex flex-col gap-8 sm:gap-10">
        <SectionHeading
          eyebrow="Experiencia"
          title="Trayectoria enfocada en casos de alto impacto"
          description="Experiencia en estudios legales y asesoría corporativa estratégica."
        />
        <div className="grid gap-4 sm:gap-6">
          {landingContent.experience.map((role, index) => (
            <article
              key={role.role}
              className="group relative overflow-hidden rounded-2xl border border-border bg-surface px-4 py-6 transition-all duration-300 sm:rounded-3xl sm:p-6 hover:border-secondary hover:shadow-lg hover:-translate-y-1"
              style={{
                transitionDelay: `${index * 50}ms`,
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-secondary/5 via-transparent to-accent/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="relative flex flex-col gap-3 border-b border-border pb-4 sm:gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-primary transition-colors duration-300 sm:text-xl group-hover:text-secondary">
                    {role.role}
                  </h3>
                  <p className="text-xs text-muted transition-colors duration-300 sm:text-sm group-hover:text-foreground">
                    {role.firm}
                  </p>
                </div>
                <div className="text-xs text-muted transition-colors duration-300 whitespace-nowrap group-hover:text-secondary sm:text-sm">
                  {role.period} · {role.location}
                </div>
              </div>
              <ul className="relative mt-4 flex list-disc flex-col gap-2 pl-4 text-xs text-foreground transition-colors duration-300 sm:gap-3 sm:text-sm group-hover:text-foreground">
                {role.highlights.map((item) => (
                  <li key={item} className="transition-transform duration-300 group-hover:translate-x-1">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </Container>
  );
};
