import { business } from "./business";

interface SendArgs {
  subject: string;
  html: string;
  replyTo?: string | undefined;
}

export async function sendSalonEmail({ subject, html, replyTo }: SendArgs): Promise<void> {
  const apiKey = process.env["RESEND_API_KEY"];
  const from =
    process.env["EMAIL_FROM"] ?? `Alisha Empire Salon <onboarding@resend.dev>`;

  if (!apiKey) {
    console.error("[email] RESEND_API_KEY is not configured");
    throw new Error("EMAIL_NOT_CONFIGURED");
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [business.appointmentEmail],
      subject,
      html,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
  });

  if (!res.ok) {
    const detail = await res.text();
    console.error("[email] Resend request failed", res.status, detail);
    throw new Error("EMAIL_SEND_FAILED");
  }
}

const shell = (title: string, body: string) => `
<div style="margin:0;padding:24px;background:#080808;font-family:Helvetica,Arial,sans-serif;">
  <div style="max-width:600px;margin:0 auto;background:#111111;border:1px solid rgba(214,168,79,0.25);border-radius:14px;overflow:hidden;">
    <div style="padding:28px 32px;border-bottom:1px solid rgba(214,168,79,0.25);text-align:center;">
      <div style="font-family:Georgia,serif;font-size:24px;color:#F1D18A;letter-spacing:1px;">Alisha Empire Salon</div>
      <div style="margin-top:8px;font-size:11px;letter-spacing:3px;color:#A7A7A7;text-transform:uppercase;">${title}</div>
    </div>
    <div style="padding:28px 32px;color:#FFFFFF;font-size:15px;line-height:1.6;">${body}</div>
    <div style="padding:18px 32px;border-top:1px solid rgba(214,168,79,0.25);color:#A7A7A7;font-size:12px;text-align:center;">
      ${business.addressFull}
    </div>
  </div>
</div>`;

const row = (label: string, value: string) => `
  <tr>
    <td style="padding:6px 0;color:#A7A7A7;font-size:13px;width:130px;">${label}</td>
    <td style="padding:6px 0;color:#FFFFFF;font-size:15px;">${value}</td>
  </tr>`;

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c,
  );

export function appointmentEmailHtml(data: {
  name: string;
  phone: string;
  email?: string | undefined;
  service: string;
  dateLabel: string;
  time: string;
  message?: string | undefined;
}) {
  const btn = (href: string, label: string) =>
    `<a href="${href}" style="display:inline-block;margin:6px 8px 0 0;padding:12px 20px;background:#D6A84F;color:#111111;text-decoration:none;border-radius:999px;font-size:14px;font-weight:bold;">${label}</a>`;

  return shell(
    "New Appointment Request",
    `
    <p style="margin:0 0 18px;color:#A7A7A7;">A new appointment <strong style="color:#F1D18A;">request</strong> has been submitted from the website. It is not confirmed until you contact the customer.</p>

    <div style="border-top:1px solid rgba(214,168,79,0.25);border-bottom:1px solid rgba(214,168,79,0.25);padding:22px 0;margin:18px 0;text-align:center;">
      <div style="font-size:11px;letter-spacing:3px;color:#A7A7A7;text-transform:uppercase;">Appointment</div>
      <div style="margin-top:14px;font-family:Georgia,serif;font-size:26px;color:#F1D18A;">${esc(data.service)}</div>
      <div style="margin-top:10px;font-size:20px;color:#FFFFFF;">${esc(data.dateLabel)}</div>
      <div style="margin-top:4px;font-size:26px;color:#D6A84F;font-weight:bold;">${esc(data.time)}</div>
    </div>

    <div style="font-size:11px;letter-spacing:3px;color:#A7A7A7;text-transform:uppercase;margin-bottom:8px;">Customer Details</div>
    <table style="width:100%;border-collapse:collapse;">
      ${row("Name", esc(data.name))}
      ${row("Phone", esc(data.phone))}
      ${row("Email", data.email ? esc(data.email) : "—")}
    </table>

    ${
      data.message
        ? `<div style="margin-top:22px;"><div style="font-size:11px;letter-spacing:3px;color:#A7A7A7;text-transform:uppercase;margin-bottom:8px;">Customer Message</div><div style="background:#0b0b0b;border:1px solid rgba(214,168,79,0.25);border-radius:10px;padding:14px;color:#FFFFFF;">${esc(data.message)}</div></div>`
        : ""
    }

    <div style="margin-top:26px;">
      ${btn(`tel:${data.phone}`, "Call Customer")}
      ${data.email ? btn(`mailto:${data.email}`, "Email Customer") : ""}
    </div>
  `,
  );
}

export function contactEmailHtml(data: {
  name: string;
  phone: string;
  email?: string | undefined;
  subject: string;
  message: string;
  submittedAt: string;
}) {
  return shell(
    "New Website Enquiry",
    `
    <table style="width:100%;border-collapse:collapse;">
      ${row("Name", esc(data.name))}
      ${row("Phone", esc(data.phone))}
      ${row("Email", data.email ? esc(data.email) : "—")}
      ${row("Subject", esc(data.subject))}
      ${row("Submitted", esc(data.submittedAt))}
    </table>
    <div style="margin-top:22px;">
      <div style="font-size:11px;letter-spacing:3px;color:#A7A7A7;text-transform:uppercase;margin-bottom:8px;">Message</div>
      <div style="background:#0b0b0b;border:1px solid rgba(214,168,79,0.25);border-radius:10px;padding:14px;color:#FFFFFF;">${esc(data.message)}</div>
    </div>
    <div style="margin-top:26px;">
      <a href="tel:${esc(data.phone)}" style="display:inline-block;margin-right:8px;padding:12px 20px;background:#D6A84F;color:#111111;text-decoration:none;border-radius:999px;font-size:14px;font-weight:bold;">Call Customer</a>
      ${data.email ? `<a href="mailto:${esc(data.email)}" style="display:inline-block;padding:12px 20px;border:1px solid #D6A84F;color:#F1D18A;text-decoration:none;border-radius:999px;font-size:14px;">Email Customer</a>` : ""}
    </div>
  `,
  );
}
