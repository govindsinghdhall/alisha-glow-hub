import { createFileRoute } from "@tanstack/react-router";
import { Clock, Instagram, Mail, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { SiteShell } from "@/components/layout/site-shell";
import { SectionHeading } from "@/components/ui/section-heading";
import { ContactForm } from "@/components/contact/contact-form";
import { GoldAnchor } from "@/components/ui/gold-button";
import { Reveal } from "@/components/ui/reveal";
import { business } from "@/lib/business";

const title = "Contact | Alisha Empire Salon, Rajouri Garden, Delhi";
const description =
  "Contact Alisha Empire Salon in Rajouri Garden, Delhi. Call, WhatsApp or send us a message about hair, colour, makeup and hair extension services.";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/contact" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
});

function ContactPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-7xl px-5 pt-36 pb-14 lg:px-8">
        <SectionHeading
          as="h1"
          align="left"
          label="Contact"
          title="Let's Talk About Your Next Look"
          description="Have a question about our services or want help choosing the right treatment? Send us a message and our team will get back to you."
        />
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-24 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <Reveal>
          <ContactForm />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex flex-col gap-6 rounded-2xl border border-border bg-surface/50 p-8">
            <div>
              <h2 className="text-xl text-gold-light">Salon Details</h2>
              <span className="hairline-gold mt-4 block h-px w-20" aria-hidden="true" />
            </div>

            <address className="space-y-5 text-sm not-italic text-muted-foreground">
              <p className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                <span>
                  {business.address.line1},<br />
                  {business.address.line2},<br />
                  {business.address.city} {business.address.postalCode}
                </span>
              </p>
              <p className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                <span>
                  <a href={`tel:${business.phoneTel}`} className="hover:text-gold">
                    {business.phone}
                  </a>
                  <br />
                  <a href={`tel:${business.secondaryPhoneTel}`} className="hover:text-gold">
                    {business.secondaryPhone}
                  </a>
                </span>
              </p>
              <p className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                <a href={`mailto:${business.email}`} className="break-all hover:text-gold">
                  {business.email}
                </a>
              </p>
              <p className="flex gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                <span>
                  {business.hours.label}
                  <br />
                  {business.hours.time}
                </span>
              </p>
              <p className="flex gap-3">
                <Instagram className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                <a
                  href={business.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold"
                >
                  @alishamehta000
                </a>
              </p>
            </address>

            <div className="flex flex-wrap gap-3">
              <GoldAnchor href={business.mapsDirections} target="_blank" rel="noopener noreferrer">
                <Navigation className="size-4" aria-hidden="true" /> Get Directions
              </GoldAnchor>
              <GoldAnchor
                href={business.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
              >
                <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
              </GoldAnchor>
            </div>
          </div>
        </Reveal>
      </section>
    </SiteShell>
  );
}
