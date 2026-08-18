import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { SiteShell } from "@/components/layout/site-shell";
import { SectionHeading } from "@/components/ui/section-heading";
import { AppointmentForm } from "@/components/booking/appointment-form";
import { serviceNames } from "@/lib/services";

const title = "Book an Appointment | Alisha Empire Salon, Rajouri Garden";
const description =
  "Request a hair, colour, treatment, makeup or hair extension appointment at Alisha Empire Salon, Rajouri Garden, Delhi. Open daily 11:00 AM – 7:00 PM.";

const searchSchema = z.object({
  service: z.string().optional(),
});

export const Route = createFileRoute("/book-appointment")({
  validateSearch: searchSchema,
  component: BookAppointmentPage,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/book-appointment" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/book-appointment" }],
  }),
});

function BookAppointmentPage() {
  const { service } = Route.useSearch();
  const initialService = service && serviceNames.includes(service) ? service : undefined;

  return (
    <SiteShell>
      <section className="mx-auto max-w-7xl px-5 pt-36 pb-12 lg:px-8">
        <SectionHeading
          as="h1"
          align="left"
          label="Appointments"
          title="Book Your Appointment"
          description="Choose your preferred service, date and time. We'll receive your request and confirm your appointment."
        />
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 lg:px-8">
        <AppointmentForm {...(initialService ? { initialService } : {})} />
      </section>
    </SiteShell>
  );
}
