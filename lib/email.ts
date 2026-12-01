import { fieldLabels, formFields, type FormName, type Values } from "./forms";
import { site } from "./site-config";

const heading: Record<FormName, string> = {
  quote: "New quote request",
  consultation: "New consultation request",
  contact: "New message from the website",
  newsletter: "New newsletter signup",
};

const escape = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const digits = (phone: string) => phone.replace(/[^\d+]/g, "");

/** Plain-text twin of the email, for clients that skip HTML. */
export function leadText(form: FormName, values: Values): string {
  return [
    heading[form],
    "",
    ...formFields[form].map((field) => `${fieldLabels[field]}: ${values[field] || "-"}`),
  ].join("\n");
}

/**
 * Lead email for the business inbox. Table layout and inline styles because mail
 * clients ignore most CSS; the 600px column shrinks to the phone width.
 */
export function leadHtml(form: FormName, values: Values): string {
  const phone = values.phone ? digits(values.phone) : "";
  const whatsapp = phone.replace(/^\+/, "").replace(/^0/, "971");
  const rows = formFields[form]
    .filter((field) => field !== "name" && field !== "message" && values[field])
    .map(
      (field) => `
      <tr>
        <td style="padding:12px 0;border-bottom:1px solid #e6e8eb;">
          <div style="font-size:13px;line-height:18px;color:#5f646d;">${escape(fieldLabels[field])}</div>
          <div style="font-size:16px;line-height:24px;color:#1f2126;font-weight:600;">${escape(values[field]!)}</div>
        </td>
      </tr>`,
    )
    .join("");

  const message = values.message
    ? `
      <tr>
        <td style="padding:16px 0 0;">
          <div style="font-size:13px;line-height:18px;color:#5f646d;">${escape(fieldLabels.message)}</div>
          <div style="margin-top:4px;padding:12px 16px;background:#f3f4f5;border-radius:8px;font-size:16px;line-height:24px;color:#1f2126;white-space:pre-wrap;">${escape(values.message)}</div>
        </td>
      </tr>`
    : "";

  const buttons = phone
    ? `
      <tr>
        <td style="padding:24px 0 0;">
          <a href="tel:${escape(phone)}" style="display:inline-block;margin:0 8px 8px 0;padding:14px 22px;background:#f58711;border-radius:8px;color:#1f2126;font-size:16px;font-weight:700;text-decoration:none;">Call ${escape(values.phone!)}</a>
          <a href="https://wa.me/${escape(whatsapp)}" style="display:inline-block;margin:0 0 8px;padding:12px 20px;border:2px solid #1f2126;border-radius:8px;color:#1f2126;font-size:16px;font-weight:700;text-decoration:none;">WhatsApp</a>
        </td>
      </tr>`
    : "";

  const who = values.name
    ? `<div style="font-size:24px;line-height:30px;font-weight:700;color:#1f2126;">${escape(values.name)}</div>`
    : "";

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<title>${escape(heading[form])}</title>
</head>
<body style="margin:0;padding:0;background:#f3f4f5;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escape(heading[form])}${values.name ? ` from ${escape(values.name)}` : ""}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f5;">
  <tr>
    <td align="center" style="padding:16px 12px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;font-family:-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
        <tr>
          <td style="background:#121315;border-radius:12px 12px 0 0;padding:20px 24px;">
            <span style="font-size:18px;line-height:24px;font-weight:700;color:#ffffff;">Diamond</span>
            <span style="font-size:18px;line-height:24px;font-weight:700;color:#f58711;"> Movers and Packers</span>
          </td>
        </tr>
        <tr><td style="height:4px;background:#f58711;font-size:0;line-height:0;">&nbsp;</td></tr>
        <tr>
          <td style="background:#ffffff;border-radius:0 0 12px 12px;padding:28px 24px 32px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td>
                  <div style="font-size:14px;line-height:20px;color:#b45309;font-weight:700;">${escape(heading[form])}</div>
                  ${who}
                </td>
              </tr>
              ${buttons}
              <tr><td style="padding:16px 0 0;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table></td></tr>
              ${message}
            </table>
          </td>
        </tr>
        <tr>
          <td style="padding:16px 24px;font-size:13px;line-height:20px;color:#5f646d;text-align:center;">
            Sent from the ${escape(site.name)} website. Reply by phone or WhatsApp.
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>`;
}
