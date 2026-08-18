import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/site-shell";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { GoldLink } from "@/components/ui/gold-button";
import { CTASection } from "@/components/home/cta-section";
import { Check } from "lucide-react";

const title = "Hair Extensions in Delhi | Alisha Empire Salon, Rajouri Garden";
const description =
  "Clip-in, halo, ponytail and coloured hair extensions at Alisha Empire Salon, Rajouri Garden. Add instant length and volume. Book your appointment today.";

export const Route = createFileRoute("/hair-extensions")({
  component: HairExtensionsPage,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/hair-extensions" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/hair-extensions" }],
  }),
});

const items = [
  {
    name: "Clip-In Hair Extensions",
    body: "Clip-in extensions provide an easy way to add length and volume whenever you want it, without any permanent commitment.",
    points: ["Add length", "Add volume", "Apply and remove yourself"],
  },
  {
    name: "Halo Extensions",
    body: "A simple, lightweight option that sits comfortably and blends with your own hair.",
    points: [
      "Instant length",
      "Instant volume",
      "Lightweight design",
      "Easy application",
      "Natural-looking finish",
    ],
  },
  {
    name: "Clip-In Bangs",
    body: "Try a fringe without cutting your hair, and switch back whenever you like.",
    points: ["Instant style change", "Heat-resistant human hair", "Easy application"],
  },
  {
    name: "Messy Bun Scrunchie",
    body: "A quick way to create a fuller, effortless bun for everyday or special occasions.",
    points: ["Quick styling", "Fuller bun appearance", "Easy application"],
  },
  {
    name: "Coloured Hair Extensions",
    body: "Explore colour without committing to permanently colouring your natural hair.",
    points: [
      "Add colour without permanent colouring",
      "Clip-in application",
      "Multiple styling possibilities",
    ],
  },
  {
    name: "Ponytail Extensions",
    body: "Create a longer, fuller ponytail in minutes.",
    points: ["Added length", "Added volume", "Quick application", "Easy removal"],
  },
];

function HairExtensionsPage() {
  return (
    <SiteShell>
      <section className="relative isolate overflow-hidden pt-36 pb-20">
        <img
          src="/images/extensions.jpg"
          alt="Long hair with extensions adding length and volume"
          width={1200}
          height={1500}
          className="absolute inset-0 -z-20 size-full object-cover object-top opacity-40"
        />
        <div
          className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(8,8,8,0.9),rgba(8,8,8,0.98))]"
          aria-hidden="true"
        />
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            as="h1"
            align="left"
            label="Hair Extensions"
            title="Instant Length, Volume & Versatility"
            description="Premium hair extension options designed to blend with your own hair and give you the freedom to change your look whenever you want."
          />
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-5 pb-24 md:grid-cols-2 lg:px-8">
        {items.map((item, i) => (
          <Reveal key={item.name} delay={(i % 2) * 0.08} className="h-full">
            <article className="flex h-full flex-col justify-between rounded-2xl border border-border/70 bg-surface/50 p-8 transition-colors hover:border-gold/50">
              <div>
                <h2 className="text-2xl text-gold-light">{item.name}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                <ul className="mt-5 space-y-2 text-sm text-foreground/90">
                  {item.points.map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <GoldLink
                to="/book-appointment"
                search={{ service: item.name }}
                variant="outline"
                className="mt-7 self-start px-6 py-2.5 text-xs"
              >
                Book Appointment
              </GoldLink>
            </article>
          </Reveal>
        ))}
      </section>

      <CTASection />
    </SiteShell>
  );
}
