import { landingContent } from "@/data/landing";
import { SectionHeading } from "@/components/landing/section-heading";
import { Container } from "@/components/landing/container";

export const LandingEducation = () => {
  return (
    <Container>
      <section id="formacion" className="flex flex-col gap-8 sm:gap-10">
        <SectionHeading
          eyebrow="Formación"
          title="Base académica sólida y actualizada"
          description="Programas especializados en derecho civil y corporativo."
        />
        <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
          {landingContent.education.map((item, index) => (
            <article
              key={item.degree}
              className="group relative overflow-hidden rounded-2xl border border-border bg-surface px-4 py-6 transition-all duration-300 sm:rounded-3xl sm:p-6 hover:border-secondary hover:shadow-lg hover:-translate-y-1"
              style={{
                transitionDelay: `${index * 75}ms`,
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <h3 className="relative text-lg font-semibold text-primary transition-colors duration-300 sm:text-xl group-hover:text-secondary">
                {item.degree}
              </h3>
              <p className="relative mt-2 text-xs text-muted transition-colors duration-300 sm:text-sm group-hover:text-foreground">
                {item.institution}
              </p>
              <p className="relative mt-4 text-xs uppercase tracking-[0.3em] text-secondary transition-colors duration-300 group-hover:text-secondary">
                {item.period}
              </p>
            </article>
          ))}
        </div>
      </section>
    </Container>
  );
};
