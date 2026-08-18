import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/site-shell";
import { ServiceGrid } from "@/components/services/service-grid";
import { SectionHeading } from "@/components/ui/section-heading";
import { CTASection } from "@/components/home/cta-section";

const title = "Salon Services | Alisha Empire Salon, Rajouri Garden";
const description =
  "Explore hair cuts, colouring, keratin, smoothening, hair spa treatments, makeup and hair extensions at Alisha Empire Salon in Rajouri Garden, Delhi.";

export const Route = createFileRoute("/services")({
  component: ServicesPage,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/services" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
});

function ServicesPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-7xl px-5 pt-36 pb-16 lg:px-8">
        <SectionHeading
          as="h1"
          align="left"
          label="Our Services"
          title="Crafted Hair & Beauty Services"
          description="Every service at Alisha Empire Salon begins with a conversation about your hair, your style and the look you want to achieve."
        />
      </section>
      <section className="mx-auto max-w-7xl px-5 pb-24 lg:px-8">
        <ServiceGrid />
      </section>
      <CTASection />
    </SiteShell>
  );
}
