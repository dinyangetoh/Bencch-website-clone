import * as z from "zod";

export const featureOptions = [
  "Global Payroll & Multi-Currency",
  "Contractor Management",
  "Employer of Record (EOR)",
  "Local Payroll & Bulk Runs",
  "Managed Tax & Pension Remittance",
  "Approval Workflows",
  "Accounting Integrations",
  "Employee Self-Service App",
] as const;

export const demoSchema = z.object({
  fullName: z.string().min(1, "Full name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(1, "Phone number is required"),
  company: z.string().min(1, "Company name is required"),
  teamComposition: z.string().min(1, "Please select team composition"),
  headcount: z.string().min(1, "Please select headcount"),
  timeline: z.string().min(1, "Please select timeline"),
  features: z.array(z.string()).refine((val) => val.length > 0, { message: "Please select at least one feature" }),
});

export const contactSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(1, "Subject is required"),
  message: z.string().min(1, "Message is required"),
});

export type DemoFormData = z.infer<typeof demoSchema>;
export type ContactFormData = z.infer<typeof contactSchema>;
