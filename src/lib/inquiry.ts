import { z } from "zod";

export const projectIntents = [
  {
    id: "product",
    label: "New product",
    hint: "From an idea to a version you can ship.",
    brief:
      "We need help taking a product from idea to something we can ship and run.",
  },
  {
    id: "business",
    label: "Business software",
    hint: "Replace a process that still lives in inboxes.",
    brief:
      "We need software around a process that still runs on spreadsheets and inboxes.",
  },
  {
    id: "ai",
    label: "AI and automation",
    hint: "Give a real workflow a clear job to do.",
    brief:
      "We want AI applied to a real workflow, with a clear job for the system to do.",
  },
  {
    id: "modernize",
    label: "Modernize a system",
    hint: "Strengthen software that already runs the business.",
    brief:
      "We have software that already runs the business, and it needs a stronger foundation.",
  },
  {
    id: "capacity",
    label: "Engineering capacity",
    hint: "Ongoing delivery support for a team or an agency.",
    brief:
      "We need ongoing engineering capacity. We can share the skills, availability, and who should own delivery.",
  },
  {
    id: "fixed-scope",
    label: "Fixed-scope work",
    hint: "One feature, integration, or API with a written outcome.",
    brief:
      "We need one defined piece of work.\n\nWhat it should do:\nSystem it has to work with:",
  },
  {
    id: "mvp-discovery",
    label: "MVP development",
    hint: "A limited first version. Free while this offer is on.",
    brief:
      "I would like the limited MVP.\n\nProduct idea:\nWho it is for:\nFeatures I need in the first version:",
  },
] as const;

const dialogIntentIds = new Set(["product", "business", "ai", "modernize"]);

export function intentsFor(variant: "page" | "dialog") {
  if (variant === "dialog") {
    return projectIntents.filter((item) => dialogIntentIds.has(item.id));
  }
  return projectIntents;
}

export type InquiryValues = {
  name: string;
  email: string;
  phone: string;
  company: string;
  intent: string;
  message: string;
};

export function inquirySchema(variant: "page" | "dialog") {
  return z.object({
    name:
      variant === "page"
        ? z
            .string()
            .trim()
            .min(2, "Add your name.")
            .max(80, "Use a shorter name.")
        : z.string().trim().max(80, "Use a shorter name."),
    email: z
      .string()
      .trim()
      .max(254, "Use a shorter email address.")
      .pipe(z.email("Use a valid email address.")),
    phone: z
      .string()
      .trim()
      .min(8, "Add a phone number we can reach.")
      .max(24, "That phone number looks too long."),
    company: z.string().trim().max(80, "Use a shorter company name."),
    intent: z.string().min(1, "Choose what you need."),
    message: z
      .string()
      .trim()
      .min(8, "Add a short note about the project.")
      .max(2000, "Keep the note under 2,000 characters."),
  }).superRefine((data, ctx) => {
    if (mvpBriefNeedsDetail(data.intent, data.message)) {
      ctx.addIssue({
        code: "custom",
        path: ["message"],
        message:
          "Add the product idea, who it is for, and the features you need in the first version.",
      });
    }
  });
}

export function intentById(id: string | undefined) {
  return projectIntents.find((item) => item.id === id) ?? projectIntents[0];
}

export function intentFromSearchParam(value: string | string[] | undefined) {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw || !projectIntents.some((item) => item.id === raw)) return undefined;
  return raw;
}

export function isStockBrief(message: string) {
  const trimmed = message.trim();
  return projectIntents.some((item) => item.brief === trimmed);
}

export function mvpBriefNeedsDetail(intent: string, message: string) {
  return intent === "mvp-discovery" && isStockBrief(message);
}
