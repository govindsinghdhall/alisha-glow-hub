import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/site-shell";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { GoldLink } from "@/components/ui/gold-button";
import { CTASection } from "@/components/home/cta-section";

const title = "Hair Colour in Rajouri Garden | Alisha Empire Salon";
const description =
  "Global hair colour, root touch up and colour consultations at Alisha Empire Salon, Rajouri Garden, Delhi. Book a colour consultation today.";

export const Route = createFileRoute("/hair-colour")({
  component: HairColourPage,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/hair-colour" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/hair-colour" }],
  }),
});

const offered = [
  {
    name: "Global Colour",
    body: "An even, all-over colour applied across the full head for a uniform finish.",
    service: "Global Colouring",
  },
  {
    name: "Root Touch Up",
    body: "Refresh regrowth so your existing colour continues to look seamless.",
    service: "Root Touch Up",
  },
  {
    name: "Colour Protection",
    body: "Care designed to help maintain the vibrancy and condition of coloured hair.",
    service: "Colour Protection",
  },
];

const consultation = ["Balayage", "Highlights", "Ombre", "Colour Refresh"];

function HairColourPage() {
  return (
    <SiteShell>
      <section className="relative isolate overflow-hidden pt-36 pb-20">
        <img
          src="/images/colour.jpg"
          alt="Hair with warm dimensional colour"
          width={1200}
          height={1500}
          className="absolute inset-0 -z-20 size-full object-cover opacity-35"
        />
        <div
          className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(8,8,8,0.88),rgba(8,8,8,0.98))]"
          aria-hidden="true"
        />
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            as="h1"
            align="left"
            label="Hair Colour"
            title="Colour That Complements You"
            description="From subtle colour refreshes to statement-making transformations, discover a colour look designed around your style, skin tone and hair condition."
          />
          <div className="mt-9">
            <GoldLink to="/book-appointment" search={{ service: "Global Colouring" }}>
              Book a Colour Consultation
            </GoldLink>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8">
        <h2 className="text-2xl text-gold-light sm:text-3xl">Colour Services</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {offered.map((item, i) => (
            <Reveal key={item.name} delay={i * 0.08} className="h-full">
              <article className="flex h-full flex-col justify-between rounded-2xl border border-border/70 bg-surface/50 p-7">
                <div>
                  <h3 className="text-xl text-foreground">{item.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
                </div>
                <GoldLink
                  to="/book-appointment"
                  search={{ service: item.service }}
                  variant="outline"
                  className="mt-6 self-start px-5 py-2.5 text-xs"
                >
                  Book Now
                </GoldLink>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 lg:px-8">
        <Reveal>
          <div className="rounded-2xl border border-border bg-surface/50 p-8 sm:p-10">
            <span className="label-caps">Consultation Options</span>
            <h2 className="mt-4 text-2xl sm:text-3xl">Techniques to Discuss In Salon</h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              The following techniques are available as consultation options. Speak with our team
              and we&apos;ll advise what suits your hair, current colour and maintenance
              preferences.
            </p>
            <ul className="mt-6 flex flex-wrap gap-3">
              {consultation.map((c) => (
                <li
                  key={c}
                  className="rounded-full border border-border px-5 py-2 text-sm text-gold-light"
                >
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      <CTASection />
    </SiteShell>
  );
}
