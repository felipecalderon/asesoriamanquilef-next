import { landingContent } from "@/data/landing";
import { Container } from "@/components/landing/container";

export const LandingStats = () => {
  return (
    <Container>
      <section className="grid gap-3 rounded-2xl border border-border bg-surface px-4 py-6 sm:gap-4 sm:rounded-3xl sm:px-6 sm:py-8 sm:grid-cols-2 md:gap-6 md:grid-cols-3">
        {landingContent.stats.map((stat, index) => (
          <div
            key={stat.label}
            className="group flex flex-col gap-2 rounded-xl border border-border/50 bg-highlight px-3 py-4 transition-all duration-300 sm:rounded-2xl sm:px-4 sm:py-4 hover:border-secondary hover:bg-secondary/10 hover:shadow-md hover:scale-105"
            style={{
              transitionDelay: `${index * 50}ms`,
            }}
          >
            <span className="text-2xl font-semibold text-primary transition-colors duration-300 group-hover:text-secondary sm:text-3xl">
              {stat.value}
            </span>
            <span className="text-xs text-muted transition-colors duration-300 group-hover:text-foreground sm:text-sm">
              {stat.label}
            </span>
          </div>
        ))}
      </section>
    </Container>
  );
};
