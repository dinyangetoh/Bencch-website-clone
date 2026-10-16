import type {
  CompanyHeadcount,
  DemoFeature,
  StartTimeline,
  TeamComposition,
} from "@/models/DemoRequest";
import type { DemoRequestFormValues } from "@/schemas/demoRequest";

export type FormFieldDef = {
  label: string;
  name: keyof Pick<
    DemoRequestFormValues,
    "fullName" | "workEmail" | "phoneNumber" | "companyName"
  >;
  type: "text" | "email" | "tel";
  placeholder: string;
  autoComplete: string;
};

export type FormOption<T extends string> = { label: string; value: T };

export const DEMO_FIELDS: FormFieldDef[] = [
  {
    label: "Full Name",
    name: "fullName",
    type: "text",
    placeholder: "Your full name",
    autoComplete: "name",
  },
  {
    label: "Work Email",
    name: "workEmail",
    type: "email",
    placeholder: "you@company.com",
    autoComplete: "email",
  },
  {
    label: "Phone Number",
    name: "phoneNumber",
    type: "tel",
    placeholder: "+2349152460824",
    autoComplete: "tel",
  },
  {
    label: "Company Name",
    name: "companyName",
    type: "text",
    placeholder: "Acme Corp",
    autoComplete: "organization",
  },
];

export const TEAM_COMPOSITION_OPTIONS: FormOption<TeamComposition>[] = [
  { label: "International Contractors", value: "International Contractors" },
  { label: "Full-time Global (EOR)", value: "Full-time Global (EOR)" },
  { label: "Local Employees only", value: "Local Employees only" },
  { label: "Mix of Local & Global team", value: "Mix of Local & Global team" },
];

export const HEADCOUNT_OPTIONS: FormOption<CompanyHeadcount>[] = [
  { label: "1–10", value: "1 - 10 employees" },
  { label: "11–50", value: "11 - 50 employees" },
  { label: "51–200", value: "51 - 200 employees" },
  { label: "201–500", value: "201 - 500 employees" },
  { label: "500+", value: "500+ employees" },
];

export const TIMELINE_OPTIONS: FormOption<StartTimeline>[] = [
  { label: "Immediately (Within 2 weeks)", value: "Immediately (Within 2 weeks)" },
  { label: "Within 1 month", value: "Within 1 month" },
  { label: "Within 1–3 months", value: "Within 1 - 3 months" },
  { label: "Just researching/exploring", value: "Just researching / exploring" },
];

export const FEATURE_OPTIONS: FormOption<DemoFeature>[] = [
  { label: "Global Payroll & Multi-Currency", value: "GLOBAL_PAYROLL_MULTI_CURRENCY" },
  { label: "Contractor Management", value: "CONTRACTOR_MANAGEMENT" },
  { label: "Employer of Record (EOR)", value: "EMPLOYER_OF_RECORD" },
  { label: "Local Payroll & Bulk Runs", value: "LOCAL_PAYROLL_BULK_RUNS" },
  { label: "Managed Tax & Pension Remittance", value: "MANAGED_TAX_PENSION_REMITTANCE" },
  { label: "Approval Workflows", value: "APPROVAL_WORKFLOWS" },
  { label: "Accounting Integrations", value: "ACCOUNTING_INTEGRATIONS" },
  { label: "Employee Self-Service App", value: "EMPLOYEE_SELF_SERVICE_APP" },
];
