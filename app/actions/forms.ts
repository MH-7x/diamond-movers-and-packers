"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  DRAFT_COOKIE,
  formFields,
  maxLength,
  validate,
  type Draft,
  type FormName,
  type Values,
} from "@/lib/forms";
import { leadHtml, leadText } from "@/lib/email";
import { isRateLimited } from "@/lib/rate-limit";
import { site } from "@/lib/site-config";

const subjects: Record<FormName, string> = {
  quote: "Quote request",
  consultation: "Free consultation request",
  contact: "Contact form message",
  newsletter: "Newsletter signup",
};

const callUs = `Please call us on ${site.phoneDisplay}.`;

/** Keeps what the visitor typed so the form can be re-rendered without client state. */
async function sendBack(returnTo: string, form: FormName, draft: Draft): Promise<never> {
  // Cookies are capped near 4KB; drop the free-text message if it will not fit.
  let value = JSON.stringify(draft);
  if (encodeURIComponent(value).length > 3500) {
    value = JSON.stringify({ ...draft, values: { ...draft.values, message: "" } });
  }
  (await cookies()).set(DRAFT_COOKIE, value, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 120,
    path: "/",
  });
  redirect(`${returnTo}?check=${form}#${form}`);
}

async function deliver(form: FormName, values: Values): Promise<boolean> {
  const text = leadText(form, values);

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.log(`[${form} form]\n${text}`);
    return true;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        // Set RESEND_FROM once the domain is verified in Resend.
        from: process.env.RESEND_FROM ?? "Website forms <onboarding@resend.dev>",
        to: [site.email],
        subject: subjects[form],
        html: leadHtml(form, values),
        text,
      }),
    });
    if (!response.ok) console.error(`[${form} form] Resend failed`, response.status, await response.text());
    return response.ok;
  } catch (error) {
    console.error(`[${form} form] Resend unreachable`, error);
    return false;
  }
}

async function handle(form: FormName, formData: FormData): Promise<void> {
  const requested = String(formData.get("returnTo") ?? "/");
  const returnTo = /^\/(?:[a-z0-9-]+\/)?$/.test(requested) ? requested : "/";

  // Honeypot: people never see this field.
  if (formData.get("company")) redirect("/thank-you/");

  const values: Values = {};
  for (const field of formFields[form]) {
    values[field] = String(formData.get(field) ?? "").trim().slice(0, maxLength[field]);
  }

  const errors = validate(form, values);
  if (Object.keys(errors).length > 0) await sendBack(returnTo, form, { form, values, errors });

  const requestHeaders = await headers();
  const ip = requestHeaders.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (isRateLimited(ip)) {
    await sendBack(returnTo, form, { form, values, errors: {}, notice: `Too many requests in a short time. ${callUs}` });
  }

  if (!(await deliver(form, values))) {
    await sendBack(returnTo, form, { form, values, errors: {}, notice: `Your request could not be sent. ${callUs}` });
  }

  (await cookies()).delete(DRAFT_COOKIE);
  redirect("/thank-you/");
}

export async function submitQuote(formData: FormData) {
  await handle("quote", formData);
}

export async function submitConsultation(formData: FormData) {
  await handle("consultation", formData);
}

export async function submitContact(formData: FormData) {
  await handle("contact", formData);
}

export async function submitNewsletter(formData: FormData) {
  await handle("newsletter", formData);
}
