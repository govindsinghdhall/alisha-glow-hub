import { MessageCircle, Phone } from "lucide-react";
import { business } from "@/lib/business";
import { GoldAnchor, GoldLink } from "@/components/ui/gold-button";
import { Reveal } from "@/components/ui/reveal";

export function CTASection() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-border bg-surface/60 px-6 py-16 text-center sm:px-16">
          <div
            className="pointer-events-none absolute -top-24 left-1/2 size-72 -translate-x-1/2 rounded-full bg-gold/10 blur-[100px]"
            aria-hidden="true"
          />
          <span className="label-caps">Ready when you are</span>
          <h2 className="mx-auto mt-5 max-w-2xl text-3xl leading-tight sm:text-4xl">
            Book your next appointment at Alisha Empire Salon
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground">
            {business.hours.label} · {business.hours.time}
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <GoldLink to="/book-appointment">Book an Appointment</GoldLink>
            <GoldAnchor href={`tel:${business.phoneTel}`} variant="outline">
              <Phone className="size-4" aria-hidden="true" /> {business.phone}
            </GoldAnchor>
            <GoldAnchor
              href={business.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
            >
              <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp Us
            </GoldAnchor>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
