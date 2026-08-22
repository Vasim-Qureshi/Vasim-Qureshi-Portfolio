import { SITE } from "@/constants/site";

/** Escape untrusted user input before interpolating into HTML email bodies. */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function layout(bodyHtml: string, preheader: string): string {
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(SITE.name)}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#05070a;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <span style="display:none;font-size:1px;color:#05070a;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;">${escapeHtml(
      preheader
    )}</span>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#05070a;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background-color:#0b0f14;border:1px solid #232d38;border-radius:16px;overflow:hidden;">
            <tr>
              <td style="padding:28px 32px;border-bottom:1px solid #232d38;">
                <span style="font-size:16px;font-weight:600;color:#f3f6f9;">Vasim<span style="color:#e8a33d;">Qureshi</span></span>
              </td>
            </tr>
            <tr>
              <td style="padding:32px;">
                ${bodyHtml}
              </td>
            </tr>
            <tr>
              <td style="padding:20px 32px;border-top:1px solid #232d38;">
                <p style="margin:0;font-size:12px;color:#8b95a1;">${escapeHtml(
                  SITE.name
                )} · ${escapeHtml(SITE.role)} · ${escapeHtml(SITE.location)}</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function row(label: string, value: string): string {
  if (!value) return "";
  return `<tr>
    <td style="padding:8px 0;font-size:12px;color:#8b95a1;font-family:ui-monospace,SFMono-Regular,monospace;text-transform:uppercase;letter-spacing:0.04em;">${escapeHtml(
      label
    )}</td>
  </tr>
  <tr>
    <td style="padding:0 0 16px 0;font-size:15px;color:#f3f6f9;line-height:1.5;">${escapeHtml(
      value
    )}</td>
  </tr>`;
}

// ── Contact form ────────────────────────────────────────────────────────

export function contactAdminEmail(data: {
  name: string;
  email: string;
  subject?: string;
  message: string;
}): { subject: string; html: string } {
  const body = `
    <p style="margin:0 0 20px 0;font-size:13px;font-weight:600;color:#e8a33d;font-family:ui-monospace,SFMono-Regular,monospace;">NEW CONTACT MESSAGE</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
      ${row("Name", data.name)}
      ${row("Email", data.email)}
      ${row("Subject", data.subject || "—")}
      ${row("Message", data.message)}
    </table>
    <a href="mailto:${escapeHtml(data.email)}" style="display:inline-block;margin-top:8px;padding:10px 20px;border-radius:999px;background-color:#e8a33d;color:#05070a;font-size:13px;font-weight:600;text-decoration:none;">Reply to ${escapeHtml(
      data.name
    )}</a>
  `;
  return {
    subject: `New contact message from ${data.name}`,
    html: layout(body, `${data.name} sent you a message via your portfolio site.`),
  };
}

export function contactClientAutoReply(data: {
  name: string;
}): { subject: string; html: string } {
  const body = `
    <p style="margin:0 0 12px 0;font-size:18px;font-weight:600;color:#f3f6f9;">Thanks for reaching out, ${escapeHtml(
      data.name
    )} 👋</p>
    <p style="margin:0 0 12px 0;font-size:14px;color:#aab4c0;line-height:1.6;">
      I've received your message and read every one myself. I'll get back to you within a day or two.
    </p>
    <p style="margin:0;font-size:14px;color:#aab4c0;line-height:1.6;">
      — ${escapeHtml(SITE.name)}
    </p>
  `;
  return {
    subject: `Got your message — ${SITE.name}`,
    html: layout(body, "Thanks for your message — I'll reply soon."),
  };
}

// ── Hire form ────────────────────────────────────────────────────────────

const LABELS: Record<string, string> = {
  "new-website": "New website",
  "web-app": "Web application",
  "e-commerce": "E-commerce store",
  "saas-platform": "SaaS platform",
  "landing-page": "Landing page",
  redesign: "Redesign / revamp",
  maintenance: "Maintenance / support",
  other: "Other",
  "under-25k": "Under ₹25,000",
  "25k-75k": "₹25,000 – ₹75,000",
  "75k-1.5l": "₹75,000 – ₹1.5L",
  "1.5l-5l": "₹1.5L – ₹5L",
  "5l-plus": "₹5L+",
  "not-sure": "Not sure yet",
  asap: "ASAP",
  "1-2-weeks": "1–2 weeks",
  "1-month": "Within a month",
  "1-3-months": "1–3 months",
  flexible: "Flexible",
  "one-time": "One-time project",
  "part-time": "Part-time",
  "full-time": "Full-time",
  retainer: "Monthly retainer",
};

export function hireAdminEmail(data: {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  role?: string;
  projectType: string;
  budget: string;
  timeline: string;
  engagementType: string;
  message: string;
  referenceLinks?: string;
}): { subject: string; html: string } {
  const body = `
    <p style="margin:0 0 20px 0;font-size:13px;font-weight:600;color:#4fd1c5;font-family:ui-monospace,SFMono-Regular,monospace;">NEW HIRE REQUEST</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
      ${row("Name", data.name)}
      ${row("Email", data.email)}
      ${row("Phone", data.phone || "—")}
      ${row("Company", data.company || "—")}
      ${row("Role / Title", data.role || "—")}
      ${row("Project type", LABELS[data.projectType] || data.projectType)}
      ${row("Budget", LABELS[data.budget] || data.budget)}
      ${row("Timeline", LABELS[data.timeline] || data.timeline)}
      ${row("Engagement", LABELS[data.engagementType] || data.engagementType)}
      ${row("Reference links", data.referenceLinks || "—")}
      ${row("Project details", data.message)}
    </table>
    <a href="mailto:${escapeHtml(data.email)}" style="display:inline-block;margin-top:8px;padding:10px 20px;border-radius:999px;background-color:#4fd1c5;color:#05070a;font-size:13px;font-weight:600;text-decoration:none;">Reply to ${escapeHtml(
      data.name
    )}</a>
  `;
  return {
    subject: `New hire request from ${data.name}${data.company ? ` (${data.company})` : ""}`,
    html: layout(body, `${data.name} wants to hire you for a ${LABELS[data.projectType] || data.projectType}.`),
  };
}

export function hireClientAutoReply(data: {
  name: string;
  projectType: string;
}): { subject: string; html: string } {
  const body = `
    <p style="margin:0 0 12px 0;font-size:18px;font-weight:600;color:#f3f6f9;">Thanks for the details, ${escapeHtml(
      data.name
    )} 🚀</p>
    <p style="margin:0 0 12px 0;font-size:14px;color:#aab4c0;line-height:1.6;">
      I've received your ${escapeHtml(
        LABELS[data.projectType] || data.projectType
      )} request. I'll review the scope and get back to you within 24–48 hours with next steps.
    </p>
    <p style="margin:0;font-size:14px;color:#aab4c0;line-height:1.6;">
      — ${escapeHtml(SITE.name)}
    </p>
  `;
  return {
    subject: `Request received — ${SITE.name}`,
    html: layout(body, "Thanks for the project details — I'll follow up soon."),
  };
}
