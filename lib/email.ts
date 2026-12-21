import { CONTACT } from "@/lib/site"

// Email clients ignore external CSS and most modern layout, so these templates
// use table layout with inline styles, mirroring the site's palette.
const C = {
  navy: "#0f3050",
  ink: "#0d1013",
  red: "#e43d2f",
  bg: "#f5f8fa",
  border: "#e3e9ee",
  muted: "#8b97a3",
}
const FONT = "Inter,'Segoe UI',Helvetica,Arial,sans-serif"

export const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!)

function layout({ preheader, title, body }: { preheader: string; title: string; body: string }) {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(title)}</title></head>
<body style="margin:0;padding:0;background:${C.bg};font-family:${FONT};color:${C.ink};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.bg};padding:32px 12px;">
<tr><td align="center">
  <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid ${C.border};">
    <tr><td style="background:${C.navy};padding:28px 32px;">
      <div style="font-size:24px;font-weight:800;letter-spacing:0.14em;color:#ffffff;">STONE<span style="color:${C.red};">MIX</span></div>
      <div style="margin-top:4px;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#a9bccd;">From stone to strength</div>
    </td></tr>
    <tr><td style="height:4px;background:${C.red};font-size:0;line-height:0;">&nbsp;</td></tr>
    <tr><td style="padding:32px;">${body}</td></tr>
    <tr><td style="background:${C.bg};border-top:1px solid ${C.border};padding:20px 32px;font-size:12px;line-height:1.6;color:${C.muted};">
      Shepperton, Surrey TW17 &nbsp;·&nbsp; <a href="mailto:${CONTACT.email}" style="color:${C.muted};">${CONTACT.email}</a> &nbsp;·&nbsp; <a href="${CONTACT.phoneHref}" style="color:${C.muted};text-decoration:none;">${CONTACT.phone}</a>
    </td></tr>
  </table>
</td></tr></table>
</body></html>`
}

const heading = (text: string) =>
  `<h1 style="margin:0 0 8px;font-size:26px;line-height:1.25;font-weight:700;letter-spacing:-0.02em;color:${C.navy};">${text}</h1>`

const row = (label: string, value: string) =>
  `<tr>
    <td style="padding:12px 0;border-bottom:1px solid ${C.border};width:110px;font-size:11px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:${C.muted};vertical-align:top;">${label}</td>
    <td style="padding:12px 0;border-bottom:1px solid ${C.border};font-size:15px;color:${C.ink};">${value}</td>
  </tr>`

const button = (href: string, label: string, bg: string) =>
  `<td style="padding:0 10px 10px 0;"><table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="background:${bg};border-radius:4px;">
    <a href="${href}" style="display:inline-block;padding:14px 20px;font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;white-space:nowrap;color:#ffffff;text-decoration:none;">${label}</a>
  </td></tr></table></td>`

type Booking = { name: string; email: string; phone: string; service: string; message: string; source?: string }

export function ownerEmail(b: Booking) {
  const body = `
    <div style="display:inline-block;background:${C.red};color:#fff;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;padding:5px 10px;border-radius:4px;margin-bottom:14px;">New quote request</div>
    ${heading(escapeHtml(b.service))}
    <p style="margin:0 0 24px;font-size:15px;color:#4a5560;">${escapeHtml(b.name)} has asked for a quote through the website.</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid ${C.border};">
      ${row("Name", escapeHtml(b.name))}
      ${row("Email", `<a href="mailto:${escapeHtml(b.email)}" style="color:${C.navy};">${escapeHtml(b.email)}</a>`)}
      ${row("Phone", b.phone ? `<a href="tel:${escapeHtml(b.phone.replace(/[^\d+]/g, ""))}" style="color:${C.navy};text-decoration:none;">${escapeHtml(b.phone)}</a>` : "—")}
      ${row("Service", escapeHtml(b.service))}
      ${row("Sent from", escapeHtml(b.source || "—"))}
    </table>
    <div style="margin-top:24px;background:${C.bg};border:1px solid ${C.border};border-radius:10px;padding:18px 20px;">
      <div style="font-size:11px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:${C.muted};margin-bottom:8px;">Message</div>
      <div style="font-size:15px;line-height:1.6;color:${C.ink};">${escapeHtml(b.message || "No message provided.").replace(/\n/g, "<br>")}</div>
    </div>
    <table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:28px;"><tr>
      ${b.phone ? button(`tel:${escapeHtml(b.phone.replace(/[^\d+]/g, ""))}`, `Call ${escapeHtml(b.name.split(" ")[0])}`, C.red) : ""}
      ${button(`mailto:${escapeHtml(b.email)}?subject=${encodeURIComponent("Re: your Stonemix quote request")}`, `Email ${escapeHtml(b.name.split(" ")[0])}`, C.navy)}
    </tr></table>`
  return {
    html: layout({ preheader: `${b.name} — ${b.service}`, title: "New quote request", body }),
    text: `New quote request\n\nName: ${b.name}\nEmail: ${b.email}\nPhone: ${b.phone || "—"}\nService: ${b.service}\nSent from: ${b.source || "—"}\n\n${b.message || "(no message)"}`,
  }
}

const NEXT_STEPS = [
  ["We review your request", "We check the mix, quantity and access for your job."],
  ["We call you back", "To confirm the price and book a delivery slot that suits you."],
  ["We mix and pour on site", "Fresh concrete, mixed by volume. You only pay for what you use."],
]

export function customerEmail(b: Booking) {
  const first = escapeHtml(b.name.split(" ")[0])
  const steps = NEXT_STEPS.map(
    ([title, line], i) => `<tr>
      <td style="width:44px;padding:0 0 18px;vertical-align:top;">
        <div style="width:30px;height:30px;line-height:30px;border-radius:15px;background:${C.navy};color:#fff;text-align:center;font-size:13px;font-weight:700;">${i + 1}</div>
      </td>
      <td style="padding:4px 0 18px;vertical-align:top;">
        <div style="font-size:15px;font-weight:700;color:${C.ink};">${title}</div>
        <div style="margin-top:3px;font-size:14px;line-height:1.55;color:#4a5560;">${line}</div>
      </td>
    </tr>`
  ).join("")

  const body = `
    <div style="display:inline-block;background:#e8f5ee;color:#1d7a46;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;padding:5px 10px;border-radius:4px;margin-bottom:14px;">&#10003; Request received</div>
    ${heading(`Thanks, ${first}.`)}
    <p style="margin:0 0 26px;font-size:16px;line-height:1.6;color:#4a5560;">Your quote request has reached the Stonemix team. Here&rsquo;s a copy for your records.</p>

    <div style="background:${C.bg};border:1px solid ${C.border};border-left:4px solid ${C.red};border-radius:10px;padding:6px 20px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
        ${row("Service", `<strong style="color:${C.navy};">${escapeHtml(b.service)}</strong>`)}
        ${row("Name", escapeHtml(b.name))}
        ${row("Phone", escapeHtml(b.phone || "—"))}
        ${row("Email", escapeHtml(b.email))}
      </table>
      ${b.message ? `<div style="padding:14px 0 12px;"><div style="font-size:11px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:${C.muted};margin-bottom:6px;">Your message</div><div style="font-size:14px;line-height:1.6;color:${C.ink};">${escapeHtml(b.message).replace(/\n/g, "<br>")}</div></div>` : ""}
    </div>

    <div style="margin:32px 0 16px;font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:${C.red};">What happens next</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${steps}</table>

    <div style="margin-top:12px;border-top:1px solid ${C.border};padding-top:24px;">
      <div style="font-size:15px;line-height:1.6;color:#4a5560;margin-bottom:14px;">Need concrete sooner, or want to add details? Get us straight away:</div>
      <table role="presentation" cellpadding="0" cellspacing="0"><tr>
        ${button(CONTACT.phoneHref, `Call ${CONTACT.phone}`, C.navy)}
        ${button(CONTACT.whatsappHref, "WhatsApp us", "#1fa855")}
      </tr></table>
    </div>

    <p style="margin:22px 0 0;font-size:15px;line-height:1.6;color:#4a5560;">Thanks again,<br><strong style="color:${C.ink};">The Stonemix team</strong></p>`
  return {
    html: layout({
      preheader: `We've got your ${b.service} request. Here's what happens next.`,
      title: "We've received your quote request",
      body,
    }),
    text: `Hi ${b.name.split(" ")[0]},

Thanks for your quote request. It has reached the Stonemix team.

Service: ${b.service}
Name: ${b.name}
Phone: ${b.phone || "—"}
Email: ${b.email}${b.message ? `\nMessage: ${b.message}` : ""}

What happens next
1. We review your request: mix, quantity and access.
2. We call you back to confirm the price and book a delivery slot.
3. We mix and pour fresh on site. You only pay for what you use.

Need us sooner? Call ${CONTACT.phone} or WhatsApp ${CONTACT.whatsappHref}

The Stonemix team`,
  }
}
