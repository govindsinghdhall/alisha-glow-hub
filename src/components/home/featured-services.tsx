import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { GoldLink } from "@/components/ui/gold-button";
import colourImage from "/images/colour.jpg?url";
import makeupImage from "/images/makeup.jpg?url";
import extensionsImage from "/images/extensions.jpg?url";

const featured = [
  {
    title: "Hair Colour",
    image: colourImage,
    alt: "Hair with warm, dimensional colour styled in soft waves",
    body: "From subtle colour refreshes to statement-making transformations, discover a colour look designed around your style.",
    cta: "Explore Hair Colour",
    to: "/hair-colour",
  },
  {
    title: "Makeup",
    image: makeupImage,
    alt: "Bridal makeup look with detailed eye artistry",
    body: "From celebrations to bridal occasions, create a polished look designed for your moment.",
    cta: "Explore Makeup",
    to: "/makeup",
  },
  {
    title: "Hair Extensions",
    image: extensionsImage,
    alt: "Long, voluminous hair with extensions",
    body: "Add instant length, volume and versatility with premium hair extension options.",
    cta: "Explore Hair Extensions",
    to: "/hair-extensions",
  },
];

export function FeaturedServices() {
  return (
    <section className="border-y border-border/60 bg-surface/30 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading label="Signature" title="Featured Services" />

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {featured.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.1} className="h-full">
              <article className="group relative flex h-full min-h-[30rem] flex-col justify-end overflow-hidden rounded-2xl border border-border/70">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  width={1200}
                  height={1500}
                  className="absolute inset-0 size-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,8,0.15)_0%,rgba(8,8,8,0.85)_60%,rgba(8,8,8,0.97)_100%)]"
                  aria-hidden="true"
                />
                <div className="relative p-7">
                  <h3 className="text-2xl text-gold-light">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                  <GoldLink to={item.to} variant="outline" className="mt-6 px-5 py-2.5 text-xs">
                    {item.cta} <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </GoldLink>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
