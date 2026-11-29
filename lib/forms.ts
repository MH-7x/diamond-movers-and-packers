import { movingTypes } from "./site-config";

export const DRAFT_COOKIE = "form_draft";

export type FormName = "quote" | "consultation" | "contact" | "newsletter";

export type FieldName =
  | "name"
  | "phone"
  | "email"
  | "movingFrom"
  | "movingTo"
  | "date"
  | "movingType"
  | "message";

export const formFields: Record<FormName, FieldName[]> = {
  quote: ["name", "phone", "movingFrom", "movingTo", "date", "movingType", "message"],
  consultation: ["name", "phone", "date", "message"],
  contact: ["name", "phone", "message"],
  newsletter: ["email"],
};

export const fieldLabels: Record<FieldName, string> = {
  name: "Name",
  phone: "Phone Number",
  email: "Email Address",
  movingFrom: "Moving From",
  movingTo: "Moving To",
  date: "Preferred Date",
  movingType: "Moving Type",
  message: "Message",
};

export const maxLength: Record<FieldName, number> = {
  name: 80,
  phone: 24,
  email: 120,
  movingFrom: 120,
  movingTo: 120,
  date: 10,
  movingType: 40,
  message: 1000,
};

export type Values = Partial<Record<FieldName, string>>;

export type Draft = {
  form?: FormName;
  values: Values;
  errors: Values;
  notice?: string;
};

export const emptyDraft: Draft = { values: {}, errors: {} };

/** Everything is required except the message, apart from the contact form where it is the point. */
export function validate(form: FormName, values: Values): Values {
  const errors: Values = {};
  for (const field of formFields[form]) {
    const value = values[field] ?? "";
    if (field === "name" && value.length < 2) errors.name = "Enter your name.";
    if (field === "phone") {
      const digits = value.replace(/\D/g, "");
      if (!/^\+?[\d\s()-]+$/.test(value) || digits.length < 7 || digits.length > 15) {
        errors.phone = "Enter a phone number we can call, for example 050 123 4567.";
      }
    }
    if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      errors.email = "Enter an email address, for example name@example.com.";
    }
    if (field === "movingFrom" && !value) errors.movingFrom = "Enter the area or building you are moving from.";
    if (field === "movingTo" && !value) errors.movingTo = "Enter the area or building you are moving to.";
    if (field === "date") {
      // "Today" in the UAE, formatted as YYYY-MM-DD
      const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dubai" }).format(new Date());
      if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || Number.isNaN(Date.parse(value))) {
        errors.date = "Choose your preferred date.";
      } else if (value < today) {
        errors.date = "Choose today or a later date.";
      }
    }
    if (field === "movingType" && !(movingTypes as readonly string[]).includes(value)) {
      errors.movingType = "Choose a moving type.";
    }
    if (field === "message" && form === "contact" && !value) errors.message = "Write your message.";
  }
  return errors;
}
