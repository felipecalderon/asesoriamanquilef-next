import { landingContent } from "@/data/landing";
import { SectionHeading } from "@/components/landing/section-heading";
import { Container } from "@/components/landing/container";
import { ContactForm } from "@/components/landing/contact-form";

export const LandingContact = () => {
  return (
    <Container>
      <section id="contacto" className="flex flex-col gap-8 sm:gap-10">
        <SectionHeading
          eyebrow="Contacto"
          title="Conversemos sobre tu caso"
          description="Agenda una consulta inicial o solicita una evaluación jurídica."
        />
        <div className="grid gap-4 sm:gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-surface px-4 py-6 transition-all duration-300 sm:rounded-3xl sm:p-6 hover:shadow-lg">
            <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-0 transition-opacity duration-300 hover:opacity-100" />
            <div className="relative flex flex-col gap-4 text-sm text-muted">
              <div className="group transition-all duration-300 hover:translate-x-1">
                <p className="text-xs uppercase tracking-[0.3em] text-secondary transition-colors duration-300 group-hover:text-secondary">
                  Email
                </p>
                <a
                  className="mt-2 block text-base font-semibold text-primary transition-colors duration-300 group-hover:text-secondary"
                  href={`mailto:${landingContent.contact.email}`}
                >
                  {landingContent.contact.email}
                </a>
              </div>
              <div className="group transition-all duration-300 hover:translate-x-1">
                <p className="text-xs uppercase tracking-[0.3em] text-secondary">
                  Teléfono
                </p>
                <a
                  className="mt-2 block text-base font-semibold text-primary transition-colors duration-300 group-hover:text-secondary"
                  href={`tel:${landingContent.contact.phone}`}
                >
                  {landingContent.contact.phone}
                </a>
              </div>
              <div className="group transition-all duration-300 hover:translate-x-1">
                <p className="text-xs uppercase tracking-[0.3em] text-secondary">
                  Oficina
                </p>
                <p className="mt-2 text-base text-foreground transition-colors duration-300 group-hover:text-primary">
                  {landingContent.contact.office}
                </p>
              </div>
              <div className="rounded-xl border border-border bg-background p-3 text-xs text-muted transition-all duration-300 sm:rounded-2xl sm:p-4 sm:text-sm hover:border-secondary hover:bg-secondary/5">
                {landingContent.contact.responseTime}
              </div>
              <div className="rounded-xl border border-border bg-highlight px-3 py-2 text-xs font-semibold text-primary transition-all duration-300 sm:rounded-2xl sm:px-4 sm:py-3 sm:text-sm hover:bg-highlight/80 hover:shadow-md">
                {landingContent.contact.advisoryCost}
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-4 sm:gap-6">
            <ContactForm />
            <div className="relative overflow-hidden rounded-2xl border border-border bg-primary px-4 py-6 text-primary-foreground transition-all duration-300 sm:rounded-3xl sm:p-6 hover:shadow-xl hover:shadow-primary/25">
              <div className="absolute -right-12 -top-16 h-40 w-40 rounded-full bg-accent/30 blur-3xl transition-all duration-500" />
              <div className="absolute -bottom-16 -left-10 h-36 w-36 rounded-full bg-secondary/30 blur-3xl transition-all duration-500" />
              <h3 className="relative text-xl font-semibold sm:text-2xl">
                Primera consulta estratégica
              </h3>
              <p className="relative mt-3 text-xs text-primary-foreground/80 sm:mt-4 sm:text-sm">
                Prepararé una ruta de acción con prioridades claras y un plan
                realista para proteger el bienestar animal.
              </p>
              <div className="relative mt-4 flex flex-col gap-3 text-xs transition-all duration-300 sm:mt-6 sm:text-sm">
                <div className="flex items-center justify-between border-b border-primary-foreground/20 pb-2 transition-colors duration-300 hover:border-primary-foreground/40 sm:pb-3">
                  <span>Duración</span>
                  <span className="font-semibold">45 minutos</span>
                </div>
                <div className="flex items-center justify-between border-b border-primary-foreground/20 pb-2 transition-colors duration-300 hover:border-primary-foreground/40 sm:pb-3">
                  <span>Modalidad</span>
                  <span className="font-semibold">Videollamada</span>
                </div>
                <div className="flex items-center justify-between transition-colors duration-300 hover:border-primary-foreground/40">
                  <span>Seguimiento</span>
                  <span className="font-semibold">Informe en 48h</span>
                </div>
              </div>
              <a
                className="relative mt-4 inline-flex items-center justify-center rounded-full bg-accent px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground transition-all duration-300 sm:mt-6 sm:px-6 sm:py-3 hover:shadow-lg hover:shadow-accent/50 hover:scale-105"
                href={landingContent.primaryCta.href}
              >
                {landingContent.primaryCta.label}
              </a>
            </div>
          </div>
        </div>
      </section>
    </Container>
  );
};
