import { Sparkles } from "lucide-react";
import type { Service } from "@/lib/services";
import { GoldLink } from "@/components/ui/gold-button";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="group flex h-full flex-col justify-between rounded-2xl border border-border/70 bg-surface/60 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-gold/60 hover:bg-surface">
      <div>
        <span className="inline-flex size-10 items-center justify-center rounded-full border border-border text-gold transition-colors group-hover:bg-gold/10">
          <Sparkles className="size-4" aria-hidden="true" />
        </span>
        <h3 className="mt-5 text-xl text-foreground">{service.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {service.shortDescription}
        </p>
      </div>
      <GoldLink
        to="/book-appointment"
        search={{ service: service.name }}
        variant="outline"
        className="mt-6 w-full px-5 py-2.5 text-xs"
      >
        Book Now
      </GoldLink>
    </article>
  );
}
