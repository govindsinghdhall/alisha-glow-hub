import { Link } from "@tanstack/react-router";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { business } from "@/lib/business";

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Hair Extensions", to: "/hair-extensions" },
  { label: "Makeup", to: "/makeup" },
  { label: "Hair Colour", to: "/hair-colour" },
  { label: "Contact", to: "/contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/60 pb-28 lg:pb-10">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <h3 className="text-2xl text-gold-light">Alisha Empire Salon</h3>
          <p className="mt-3 text-sm text-muted-foreground">{business.tagline}</p>
          <a
            href={business.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-xs text-gold-light transition-colors hover:bg-gold/10"
          >
            <Instagram className="size-4" aria-hidden="true" /> Instagram
          </a>
        </div>

        <nav aria-label="Footer navigation">
          <h4 className="label-caps">Quick Links</h4>
          <ul className="mt-5 space-y-3 text-sm">
            {quickLinks.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to as never}
                  className="text-muted-foreground transition-colors hover:text-gold"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h4 className="label-caps">Contact</h4>
          <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
            <li>
              <a href={`tel:${business.phoneTel}`} className="flex items-center gap-2 hover:text-gold">
                <Phone className="size-4 text-gold" aria-hidden="true" /> {business.phone}
              </a>
            </li>
            <li>
              <a href={`tel:${business.secondaryPhoneTel}`} className="flex items-center gap-2 hover:text-gold">
                <Phone className="size-4 text-gold" aria-hidden="true" /> {business.secondaryPhone}
              </a>
            </li>
            <li>
              <a href={`mailto:${business.email}`} className="flex items-center gap-2 break-all hover:text-gold">
                <Mail className="size-4 shrink-0 text-gold" aria-hidden="true" /> {business.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="label-caps">Opening Hours</h4>
          <p className="mt-5 text-sm text-muted-foreground">
            {business.hours.label}
            <br />
            {business.hours.time}
          </p>
          <address className="mt-6 flex gap-2 text-sm not-italic text-muted-foreground">
            <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
            <span>
              {business.address.line1},<br />
              {business.address.line2},<br />
              {business.address.city} {business.address.postalCode}
            </span>
          </address>
        </div>
      </div>

      <div className="border-t border-border/60 py-6 text-center text-xs text-muted-foreground">
        <p>© 2026 Alisha Empire Salon. All rights reserved.</p>
        <p className="mt-2">
          Website designed & developed by{" "}
          <a
            href="https://brosavo.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-foreground transition-colors hover:text-primary"
          >
            BROSAVO
          </a>
        </p>
      </div>
    </footer>
  );
}
