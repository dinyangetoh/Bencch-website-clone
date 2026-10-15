import * as z from "zod";
import {
  COMPANY_HEADCOUNTS,
  DEMO_FEATURES,
  START_TIMELINES,
  TEAM_COMPOSITIONS,
} from "@/models/DemoRequest";

/** Digits with an optional leading +, spaces, dashes and parentheses (mirrors the API). */
const PHONE_PATTERN = /^\+?[\d\s()-]+$/;

export const phoneNumberRules = z
  .string()
  .trim()
  .min(1, "Phone number is required")
  .regex(PHONE_PATTERN, "Use digits, spaces, dashes or parentheses only")
  .refine((value) => {
    const digits = value.replace(/\D/g, "").length;
    return digits >= 7 && digits <= 15;
  }, "Enter a valid phone number");

export const demoRequestSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, "Full name is required")
    .max(120, "Full name must be 120 characters or fewer"),
  workEmail: z
    .string()
    .trim()
    .min(1, "Work email is required")
    .email("Invalid email address")
    .max(254, "Email must be 254 characters or fewer"),
  phoneNumber: phoneNumberRules,
  companyName: z
    .string()
    .trim()
    .min(1, "Company name is required")
    .max(160, "Company name must be 160 characters or fewer"),
  teamComposition: z.enum(TEAM_COMPOSITIONS, {
    errorMap: () => ({ message: "Please select team composition" }),
  }),
  companyHeadcount: z.enum(COMPANY_HEADCOUNTS, {
    errorMap: () => ({ message: "Please select headcount" }),
  }),
  startTimeline: z.enum(START_TIMELINES, {
    errorMap: () => ({ message: "Please select timeline" }),
  }),
  featuresOfInterest: z
    .array(z.enum(DEMO_FEATURES))
    .min(1, "Please select at least one feature"),
});

export type DemoRequestFormValues = z.infer<typeof demoRequestSchema>;
