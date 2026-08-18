import { Link } from "@tanstack/react-router";
import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { business } from "@/lib/business";

export function MobileBottomBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-border bg-background/95 backdrop-blur-xl lg:hidden">
      <a
        href={`tel:${business.phoneTel}`}
        className="flex flex-col items-center gap-1 py-3 text-xs text-foreground/80"
      >
        <Phone className="size-5 text-gold" aria-hidden="true" />
        Call
      </a>
      <a
        href={business.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center gap-1 border-x border-border py-3 text-xs text-foreground/80"
      >
        <MessageCircle className="size-5 text-gold" aria-hidden="true" />
        WhatsApp
      </a>
      <Link
        to="/book-appointment"
        className="flex flex-col items-center gap-1 py-3 text-xs font-medium text-primary-foreground bg-[image:var(--gradient-gold)]"
      >
        <CalendarCheck className="size-5" aria-hidden="true" />
        Book
      </Link>
    </div>
  );
}

export function WhatsAppFloat() {
  return (
    <a
      href={business.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Alisha Empire Salon on WhatsApp"
      className="fixed bottom-24 right-4 z-40 flex size-13 items-center justify-center rounded-full border border-border bg-surface text-gold shadow-[var(--glow-gold)] transition-transform hover:scale-105 lg:bottom-8 lg:right-8 lg:size-14"
    >
      <MessageCircle className="size-6" aria-hidden="true" />
    </a>
  );
}
