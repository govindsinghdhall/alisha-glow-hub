import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { business } from "@/lib/business";
import { GoldAnchor } from "@/components/ui/gold-button";
import { Reveal } from "@/components/ui/reveal";
import salonImage from "/images/salon.jpg?url";

export function LocationSection() {
  return (
    <section className="border-t border-border/60 bg-surface/30 py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
        <Reveal>
          <span className="label-caps">Find Us</span>
          <h2 className="mt-5 text-3xl sm:text-4xl">Visit Alisha Empire Salon</h2>
          <span className="hairline-gold mt-5 block h-px w-24" aria-hidden="true" />

          <address className="mt-8 space-y-5 text-sm not-italic text-muted-foreground">
            <p className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
              <span>
                {business.address.line1},<br />
                {business.address.line2},<br />
                {business.address.city} {business.address.postalCode}
              </span>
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
          </address>

          <GoldAnchor
            href={business.mapsDirections}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8"
          >
            <Navigation className="size-4" aria-hidden="true" /> Get Directions
          </GoldAnchor>
        </Reveal>

        <Reveal delay={0.1}>
          <img
            src={salonImage}
            alt="Interior of Alisha Empire Salon with dark finishes and warm gold lighting"
            loading="lazy"
            width={1600}
            height={1000}
            className="w-full rounded-2xl border border-border/70 object-cover"
          />
        </Reveal>
      </div>
    </section>
  );
}
