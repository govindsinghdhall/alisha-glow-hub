import { createServerFn } from "@tanstack/react-start";
import { appointmentSchema, contactSchema, formatLongDate } from "./validation";

const recent = new Map<string, number>();

function throttle(key: string, windowMs = 20_000) {
  const now = Date.now();
  for (const [k, t] of recent) if (now - t > 60_000) recent.delete(k);
  const last = recent.get(key);
  if (last && now - last < windowMs) return false;
  recent.set(key, now);
  return true;
}

export const submitAppointment = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => appointmentSchema.parse(input))
  .handler(async ({ data }) => {
    if (data.company) throw new Error("Invalid submission");
    if (!throttle(`appt:${data.phone}`)) {
      return { ok: false as const, error: "DUPLICATE" };
    }

    const { appointmentEmailHtml, sendSalonEmail } = await import("./email.server");
    const dateLabel = formatLongDate(data.date);

    try {
      await sendSalonEmail({
        subject: `New Appointment Request — ${data.service} — ${dateLabel} at ${data.time}`,
        html: appointmentEmailHtml({
          name: data.name,
          phone: data.phone,
          email: data.email || undefined,
          service: data.service,
          dateLabel,
          time: data.time,
          message: data.message || undefined,
        }),
        replyTo: data.email || undefined,
      });
      return { ok: true as const, dateLabel };
    } catch (err) {
      console.error("[appointments] submission failed", err);
      return { ok: false as const, error: "SEND_FAILED" };
    }
  });

export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    if (data.company) throw new Error("Invalid submission");
    if (!throttle(`contact:${data.phone}`)) {
      return { ok: false as const, error: "DUPLICATE" };
    }

    const { contactEmailHtml, sendSalonEmail } = await import("./email.server");

    try {
      await sendSalonEmail({
        subject: `New Website Enquiry — ${data.subject}`,
        html: contactEmailHtml({
          name: data.name,
          phone: data.phone,
          email: data.email || undefined,
          subject: data.subject,
          message: data.message,
          submittedAt: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
        }),
        replyTo: data.email || undefined,
      });
      return { ok: true as const };
    } catch (err) {
      console.error("[contact] submission failed", err);
      return { ok: false as const, error: "SEND_FAILED" };
    }
  });
