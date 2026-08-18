import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/site-shell";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { GoldLink } from "@/components/ui/gold-button";
import { CTASection } from "@/components/home/cta-section";

const title = "Bridal & Party Makeup in Rajouri Garden | Alisha Empire Salon";
const description =
  "Bridal, reception, engagement and party makeup at Alisha Empire Salon, Rajouri Garden, Delhi. Book a makeup appointment for your next occasion.";

export const Route = createFileRoute("/makeup")({
  component: MakeupPage,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/makeup" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/makeup" }],
  }),
});

const looks = [
  {
    name: "Bridal & Reception Makeup",
    body: "A complete bridal look created around your outfit, jewellery and the mood of your day, with a refreshed finish for your reception.",
    image: "/images/makeup.jpg",
    alt: "Bridal makeup look with detailed eyes and warm tones",
  },
  {
    name: "Party Makeup",
    body: "A polished, camera-ready look for celebrations, festive evenings and nights out.",
    image: "/images/hero.jpg",
    alt: "Evening party makeup with glowing skin",
  },
  {
    name: "Engagement Makeup",
    body: "An elegant, refined look designed to feel special without ever feeling heavy.",
    image: "/images/colour.jpg",
    alt: "Soft elegant makeup styling for an engagement",
  },
  {
    name: "Base Makeup",
    body: "Complexion prep, flawless base application and finishing for a natural, long-lasting glow.",
    image: "/images/salon.jpg",
    alt: "Makeup base application at the salon",
  },
  {
    name: "Eye Makeup",
    body: "Detailed eye artistry, from soft everyday definition to full glam with lashes and liner.",
    image: "/images/extensions.jpg",
    alt: "Detailed eye makeup artistry",
  },
];

function MakeupPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-7xl px-5 pt-36 pb-16 lg:px-8">
        <SectionHeading
          as="h1"
          align="left"
          label="Makeup"
          title="Makeup for Your Most Important Moments"
          description="Whether you're celebrating, attending an event or preparing for your wedding day, our makeup services are designed to create a polished look that feels uniquely yours."
        />
      </section>

      <div className="mx-auto flex max-w-7xl flex-col gap-20 px-5 pb-24 lg:px-8">
        {looks.map((look, i) => (
          <Reveal key={look.name}>
            <article
              className={`grid items-center gap-8 lg:grid-cols-2 ${i % 2 === 1 ? "lg:[&>figure]:order-2" : ""}`}
            >
              <figure className="overflow-hidden rounded-2xl border border-border/70">
                <img
                  src={look.image}
                  alt={look.alt}
                  loading="lazy"
                  width={1200}
                  height={1500}
                  className="h-80 w-full object-cover transition-transform duration-[1200ms] hover:scale-105 lg:h-[28rem]"
                />
              </figure>
              <div>
                <h2 className="text-3xl text-gold-light">{look.name}</h2>
                <span className="hairline-gold mt-4 block h-px w-20" aria-hidden="true" />
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{look.body}</p>
                <GoldLink
                  to="/book-appointment"
                  search={{ service: look.name }}
                  className="mt-7"
                >
                  Book Now
                </GoldLink>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <CTASection />
    </SiteShell>
  );
}
