import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2 } from "lucide-react";
import { contactSchema, type ContactInput } from "@/lib/validation";
import { submitContact } from "@/lib/forms.functions";
import { GoldButton } from "@/components/ui/gold-button";

const inputClass =
  "w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60";

export function ContactForm() {
  const send = useServerFn(submitContact);
  const [serverError, setServerError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", phone: "", email: "", subject: "", message: "", company: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    setServerError(null);
    try {
      const result = await send({ data: values });
      if (result.ok) setSent(true);
      else
        setServerError(
          result.error === "DUPLICATE"
            ? "We've already received your message. Please give us a moment, or call us directly."
            : "We couldn't submit your request right now. Please call us directly at +91-9899130018.",
        );
    } catch {
      setServerError("Something went wrong. Please try again or call us directly.");
    }
  });

  if (sent) {
    return (
      <div className="rounded-3xl border border-gold/40 bg-surface/60 p-10 text-center">
        <span className="mx-auto flex size-14 items-center justify-center rounded-full border border-gold/50 text-gold">
          <CheckCircle2 className="size-7" aria-hidden="true" />
        </span>
        <h2 className="mt-6 text-2xl text-gold-light">Message Sent</h2>
        <p className="mt-3 text-sm text-muted-foreground">
          Thank you for reaching out. Our team will get back to you soon.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="mb-2 block text-sm">
            Full Name <span className="text-gold">*</span>
          </label>
          <input id="c-name" type="text" autoComplete="name" className={inputClass} {...register("name")} />
          {errors.name ? <p className="mt-2 text-xs text-destructive">{errors.name.message}</p> : null}
        </div>
        <div>
          <label htmlFor="c-phone" className="mb-2 block text-sm">
            Phone Number <span className="text-gold">*</span>
          </label>
          <input id="c-phone" type="tel" autoComplete="tel" className={inputClass} {...register("phone")} />
          {errors.phone ? <p className="mt-2 text-xs text-destructive">{errors.phone.message}</p> : null}
        </div>
      </div>

      <div>
        <label htmlFor="c-email" className="mb-2 block text-sm">
          Email <span className="text-muted-foreground">(optional)</span>
        </label>
        <input id="c-email" type="email" autoComplete="email" className={inputClass} {...register("email")} />
        {errors.email ? <p className="mt-2 text-xs text-destructive">{errors.email.message}</p> : null}
      </div>

      <div>
        <label htmlFor="c-subject" className="mb-2 block text-sm">
          Subject <span className="text-gold">*</span>
        </label>
        <input id="c-subject" type="text" className={inputClass} {...register("subject")} />
        {errors.subject ? <p className="mt-2 text-xs text-destructive">{errors.subject.message}</p> : null}
      </div>

      <div>
        <label htmlFor="c-message" className="mb-2 block text-sm">
          Message <span className="text-gold">*</span>
        </label>
        <textarea id="c-message" rows={5} className={inputClass} {...register("message")} />
        {errors.message ? <p className="mt-2 text-xs text-destructive">{errors.message.message}</p> : null}
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="c-company">Company</label>
        <input id="c-company" type="text" tabIndex={-1} autoComplete="off" {...register("company")} />
      </div>

      {serverError ? (
        <p role="alert" className="rounded-xl border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive-foreground">
          {serverError}
        </p>
      ) : null}

      <GoldButton type="submit" disabled={isSubmitting} className="w-full sm:w-auto sm:self-start">
        {isSubmitting ? "Sending..." : "Send Message"}
      </GoldButton>
    </form>
  );
}
