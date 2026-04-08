import { LandingContact } from "@/components/landing/landing-contact";
import { LandingCases } from "@/components/landing/landing-cases";
import { LandingEducation } from "@/components/landing/landing-education";
import { LandingExperience } from "@/components/landing/landing-experience";
import { LandingFooter } from "@/components/landing/landing-footer";
import { LandingHeader } from "@/components/landing/landing-header";
import { LandingHero } from "@/components/landing/landing-hero";
import { LandingPublications } from "@/components/landing/landing-publications";
import { LandingServices } from "@/components/landing/landing-services";
import { LandingStats } from "@/components/landing/landing-stats";
import { LandingTestimonials } from "@/components/landing/landing-testimonials";
import { LandingConferences } from "@/components/landing/landing-conferences";
import { LandingGallery } from "@/components/landing/landing-gallery";

export const LandingPage = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <div className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_#eef3f5_0%,_#f5f2ee_48%,_#f5f2ee_100%)]" />
        <div className="absolute right-[-220px] top-[-200px] -z-10 h-[420px] w-[420px] rounded-full bg-accent/25 blur-3xl" />
        <div className="absolute left-[-200px] top-[240px] -z-10 h-[360px] w-[360px] rounded-full bg-secondary/20 blur-3xl" />
        <div className="absolute left-[30%] top-[-140px] -z-10 h-[260px] w-[260px] rounded-full bg-primary/10 blur-[120px]" />
        <LandingHeader />
        <LandingHero />
      </div>
      <main className="flex flex-1 flex-col gap-12 pb-16 sm:gap-16 sm:pb-20">
        <LandingStats />
        <LandingGallery />
        <LandingServices />
        <LandingCases />
        <LandingExperience />
        <LandingEducation />
        <LandingPublications />
        <LandingConferences />
        <LandingTestimonials />
        <LandingContact />
      </main>
      <LandingFooter />
    </div>
  );
};
