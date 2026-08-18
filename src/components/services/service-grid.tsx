import { serviceCategories, servicesByCategory } from "@/lib/services";
import { ServiceCard } from "./service-card";
import { Reveal } from "@/components/ui/reveal";

export function ServiceGrid({ categories = serviceCategories }: { categories?: typeof serviceCategories }) {
  return (
    <div className="flex flex-col gap-20">
      {categories.map((category) => (
        <section key={category} aria-labelledby={`cat-${category.replace(/\s/g, "-")}`}>
          <Reveal className="mb-8 flex items-center gap-5">
            <h2
              id={`cat-${category.replace(/\s/g, "-")}`}
              className="text-2xl text-gold-light sm:text-3xl"
            >
              {category}
            </h2>
            <span className="hairline-gold h-px flex-1" aria-hidden="true" />
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {servicesByCategory(category).map((service, i) => (
              <Reveal key={service.id} delay={Math.min(i, 5) * 0.05}>
                <ServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
