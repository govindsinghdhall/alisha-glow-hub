import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/site-shell";
import { Hero } from "@/components/home/hero";
import { IntroSection } from "@/components/home/intro-section";
import { FeaturedServices } from "@/components/home/featured-services";
import { CTASection } from "@/components/home/cta-section";
import { LocationSection } from "@/components/home/location-section";
import { ServiceGrid } from "@/components/services/service-grid";
import { SectionHeading } from "@/components/ui/section-heading";

const title =
  "Alisha Empire Salon | Hair, Makeup & Beauty Salon in Rajouri Garden";
const description =
  "Alisha Empire Salon in Rajouri Garden, Delhi offers professional hair, makeup, hair colour, hair treatment and hair extension services. Book your appointment today.";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

function Index() {
  return (
    <SiteShell>
      <Hero />
      <IntroSection />
      <FeaturedServices />
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
        <SectionHeading
          label="What We Offer"
          title="Salon Services"
          description="Hair, colour, texture, treatments, makeup and extensions — all in one place in Rajouri Garden."
        />
        <div className="mt-16">
          <ServiceGrid categories={["Hair Services", "Makeup"]} />
        </div>
      </section>
      <LocationSection />
      <CTASection />
    </SiteShell>
  );
}
