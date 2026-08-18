import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { appointmentSchema, formatLongDate, type AppointmentInput } from "@/lib/validation";
import { submitAppointment } from "@/lib/forms.functions";
import { business } from "@/lib/business";
import { GoldAnchor, GoldButton } from "@/components/ui/gold-button";
import {
  BookingSummary,
  DateSelector,
  ServiceSelector,
  StepHeading,
  TimeSlotSelector,
} from "./booking-fields";

const inputClass =
  "w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60";

const ERROR_MESSAGE =
  "We couldn't submit your request right now. Please call us directly at +91-9899130018.";

export function AppointmentForm({ initialService }: { initialService?: string }) {
  const send = useServerFn(submitAppointment);
  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState<AppointmentInput | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<AppointmentInput>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      service: initialService ?? "",
      date: "",
      time: "",
      message: "",
      company: "",
    },
  });

  const service = watch("service");
  const date = watch("date");
  const time = watch("time");

  const onSubmit = handleSubmit(async (values) => {
    setServerError(null);
    try {
      const result = await send({ data: values });
      if (result.ok) {
        setSuccess(values);
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        setServerError(
          result.error === "DUPLICATE"
            ? "We've already received a request from this number. Please give us a moment, or call us directly."
            : ERROR_MESSAGE,
        );
      }
    } catch {
      setServerError("Something went wrong. Please try again or call us directly.");
    }
  });

  if (success) {
    return (
      <div className="rounded-3xl border border-gold/40 bg-surface/60 p-8 text-center sm:p-12">
        <span className="mx-auto flex size-14 items-center justify-center rounded-full border border-gold/50 text-gold">
          <CheckCircle2 className="size-7" aria-hidden="true" />
        </span>
        <h2 className="mt-6 text-3xl text-gold-light">Appointment Request Received</h2>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground">
          Thank you, {success.name}. We&apos;ve received your appointment request for{" "}
          {success.service} on {formatLongDate(success.date)} at {success.time}. Our team will
          contact you to confirm your appointment.
        </p>

        <dl className="mx-auto mt-8 grid max-w-md gap-3 rounded-2xl border border-border bg-background/50 p-6 text-left text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Service</dt>
            <dd className="text-foreground">{success.service}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Date</dt>
            <dd className="text-foreground">{formatLongDate(success.date)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Time</dt>
            <dd className="text-gold">{success.time}</dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <GoldAnchor href={`tel:${business.phoneTel}`}>
            <Phone className="size-4" aria-hidden="true" /> Call Salon
          </GoldAnchor>
          <GoldAnchor
            href={business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
          >
            <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp Us
          </GoldAnchor>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
      <div className="flex flex-col gap-12">
        <section className="flex flex-col gap-6">
          <StepHeading step={1} title="Choose Service" />
          <ServiceSelector
            id="service"
            value={service}
            onChange={(v) => setValue("service", v, { shouldValidate: true })}
            error={errors.service?.message}
          />
        </section>

        <section className="flex flex-col gap-6">
          <StepHeading step={2} title="Choose Date & Time" />
          <DateSelector
            id="date"
            value={date}
            onChange={(v) => setValue("date", v, { shouldValidate: true })}
            error={errors.date?.message}
          />
          <TimeSlotSelector
            value={time}
            onChange={(v) => setValue("time", v, { shouldValidate: true })}
            error={errors.time?.message}
          />
        </section>

        <section className="flex flex-col gap-6">
          <StepHeading step={3} title="Your Details" />
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm">
                Full Name <span className="text-gold">*</span>
              </label>
              <input id="name" type="text" autoComplete="name" className={inputClass} {...register("name")} />
              {errors.name ? <p className="mt-2 text-xs text-destructive">{errors.name.message}</p> : null}
            </div>
            <div>
              <label htmlFor="phone" className="mb-2 block text-sm">
                Phone Number <span className="text-gold">*</span>
              </label>
              <input
                id="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+91 98765 43210"
                className={inputClass}
                {...register("phone")}
              />
              {errors.phone ? <p className="mt-2 text-xs text-destructive">{errors.phone.message}</p> : null}
            </div>
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-sm">
              Email Address <span className="text-muted-foreground">(optional)</span>
            </label>
            <input id="email" type="email" autoComplete="email" className={inputClass} {...register("email")} />
            {errors.email ? <p className="mt-2 text-xs text-destructive">{errors.email.message}</p> : null}
          </div>

          <div>
            <label htmlFor="message" className="mb-2 block text-sm">
              Additional Message <span className="text-muted-foreground">(optional)</span>
            </label>
            <textarea
              id="message"
              rows={4}
              placeholder="Tell us anything you'd like us to know about your appointment..."
              className={inputClass}
              {...register("message")}
            />
          </div>

          <div className="hidden" aria-hidden="true">
            <label htmlFor="company">Company</label>
            <input id="company" type="text" tabIndex={-1} autoComplete="off" {...register("company")} />
          </div>
        </section>
      </div>

      <aside className="flex flex-col gap-5 lg:sticky lg:top-28 lg:self-start">
        <BookingSummary service={service} date={date} time={time} />

        {serverError ? (
          <p role="alert" className="rounded-xl border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive-foreground">
            {serverError}
          </p>
        ) : null}

        <GoldButton type="submit" disabled={isSubmitting} className="w-full">
          {isSubmitting ? "Sending Request..." : "Request Appointment"}
        </GoldButton>

        <p className="text-center text-xs text-muted-foreground">
          This is an appointment request. Our team will contact you to confirm.
          <br />
          {business.hours.label} · {business.hours.time}
        </p>
      </aside>
    </form>
  );
}
