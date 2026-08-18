import { Gem, HeartHandshake, Scissors } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const features = [
  {
    icon: Scissors,
    title: "Expert Care",
    body: "Thoughtful service focused on your individual style and needs.",
  },
  {
    icon: Gem,
    title: "Premium Experience",
    body: "A comfortable, elegant salon experience from consultation to finish.",
  },
  {
    icon: HeartHandshake,
    title: "Personalised Style",
    body: "Services tailored around your look, occasion and preferences.",
  },
];

export function IntroSection() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
      <SectionHeading
        label="Our Philosophy"
        title="Beauty Designed Around You"
        description="At Alisha Empire Salon, we believe great beauty is personal. From precision haircuts and colour services to professional makeup and premium hair extensions, our services are designed to help you feel confident, polished and completely yourself."
      />

      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {features.map((f, i) => (
          <Reveal key={f.title} delay={i * 0.1}>
            <div className="h-full rounded-2xl border border-border/70 bg-surface/50 p-8 transition-colors hover:border-gold/50">
              <span className="inline-flex size-12 items-center justify-center rounded-full border border-border text-gold">
                <f.icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-xl text-foreground">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
