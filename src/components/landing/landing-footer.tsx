import { landingContent } from "@/data/landing";
import { Container } from "@/components/landing/container";

export const LandingFooter = () => {
  return (
    <Container>
      <footer className="flex flex-col gap-6 border-t border-border py-8 text-sm text-muted sm:py-10 md:flex-row md:items-center md:justify-between md:gap-8">
        <div className="flex flex-col gap-1">
          <span className="font-semibold text-primary transition-colors duration-300 hover:text-secondary">
            {landingContent.name}
          </span>
          <span className="text-xs transition-colors duration-300 sm:text-sm">
            {landingContent.location}
          </span>
        </div>
        <div className="flex flex-wrap gap-4 sm:gap-6">
          {landingContent.socials.map((item, index) => (
            <a
              key={item.label}
              href={item.href}
              className="text-xs font-semibold text-primary transition-all duration-300 sm:text-sm hover:text-secondary hover:translate-x-1"
              style={{
                transitionDelay: `${index * 50}ms`,
              }}
            >
              {item.label}
            </a>
          ))}
        </div>
      </footer>
    </Container>
  );
};
