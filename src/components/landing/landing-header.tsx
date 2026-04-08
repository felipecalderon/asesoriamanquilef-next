import { landingContent } from "@/data/landing";
import { Container } from "@/components/landing/container";

export const LandingHeader = () => {
  return (
    <header className="sticky top-0 z-40 border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <Container>
        <div className="flex items-center justify-between gap-4 py-4">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-muted">
              Portafolio Legal
            </span>
            <span className="text-lg font-semibold text-primary transition-colors">
              {landingContent.name}
            </span>
          </div>

          <nav className="hidden items-center gap-8 text-sm font-medium text-foreground md:flex">
            {landingContent.navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="relative transition-colors hover:text-secondary after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-secondary after:transition-all hover:after:w-full"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            className="group rounded-full border border-border bg-primary/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary transition-all duration-300 hover:border-secondary hover:bg-primary hover:text-primary-foreground"
            href={landingContent.primaryCta.href}
          >
            {landingContent.primaryCta.label}
          </a>
        </div>
      </Container>
    </header>
  );
};
