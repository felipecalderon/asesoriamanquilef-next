import { Container } from "@/components/landing/container";
import { SectionHeading } from "@/components/landing/section-heading";
import { ImagePlaceholder } from "@/components/landing/image-placeholder";

export const LandingGallery = () => {
  return (
    <Container>
      <section className="flex flex-col gap-8 sm:gap-10">
        <SectionHeading
          eyebrow="Ambientes"
          title="Presencia profesional sin saturar de texto"
          description="Espacios y momentos que transmiten confianza mientras decides."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <ImagePlaceholder label="Retrato" className="aspect-[4/5]" />
          <ImagePlaceholder label="Atención" className="aspect-[4/3]" />
          <ImagePlaceholder label="Oficina" className="aspect-[4/3]" />
        </div>
      </section>
    </Container>
  );
};
