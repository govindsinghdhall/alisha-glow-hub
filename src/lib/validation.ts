import { z } from "zod";
import { serviceNames, TIME_SLOTS } from "./services";

const phoneRegex = /^(?:\+?91[-\s]?)?[6-9]\d{9}$/;

const normalisePhone = (v: string) => v.replace(/[\s()-]/g, "");

export const appointmentSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(100),
  phone: z
    .string()
    .trim()
    .transform(normalisePhone)
    .refine((v) => phoneRegex.test(v), "Enter a valid Indian phone number"),
  email: z
    .string()
    .trim()
    .max(255)
    .email("Enter a valid email address")
    .optional()
    .or(z.literal("")),
  service: z.string().refine((v) => serviceNames.includes(v), "Please choose a service"),
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a date")
    .refine((v) => {
      const today = new Date();
      const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
      return v >= todayStr;
    }, "Please choose today or a future date"),
  time: z.string().refine((v) => (TIME_SLOTS as readonly string[]).includes(v), "Please choose a time"),
  message: z.string().trim().max(1000).optional().or(z.literal("")),
  company: z.string().max(0).optional().or(z.literal("")),
});

export type AppointmentInput = z.infer<typeof appointmentSchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(100),
  phone: z
    .string()
    .trim()
    .transform(normalisePhone)
    .refine((v) => phoneRegex.test(v), "Enter a valid Indian phone number"),
  email: z.string().trim().email("Enter a valid email address").max(255).optional().or(z.literal("")),
  subject: z.string().trim().min(2, "Please add a subject").max(150),
  message: z.string().trim().min(5, "Please write a short message").max(1000),
  company: z.string().max(0).optional().or(z.literal("")),
});

export type ContactInput = z.infer<typeof contactSchema>;

export function formatLongDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(y ?? 1970, (m ?? 1) - 1, d ?? 1));
  return date.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
