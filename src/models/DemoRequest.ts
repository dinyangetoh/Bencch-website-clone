/**
 * Contract for `POST /client/demo-requests` (SubmitDemoRequestDto).
 * Enum values must match the backend exactly — see the API docs.
 */

export const TEAM_COMPOSITIONS = [
  "International Contractors",
  "Full-time Global (EOR)",
  "Local Employees only",
  "Mix of Local & Global team",
] as const;

export const COMPANY_HEADCOUNTS = [
  "1 - 10 employees",
  "11 - 50 employees",
  "51 - 200 employees",
  "201 - 500 employees",
  "500+ employees",
] as const;

export const START_TIMELINES = [
  "Immediately (Within 2 weeks)",
  "Within 1 month",
  "Within 1 - 3 months",
  "Just researching / exploring",
] as const;

export const DEMO_FEATURES = [
  "GLOBAL_PAYROLL_MULTI_CURRENCY",
  "CONTRACTOR_MANAGEMENT",
  "EMPLOYER_OF_RECORD",
  "LOCAL_PAYROLL_BULK_RUNS",
  "MANAGED_TAX_PENSION_REMITTANCE",
  "APPROVAL_WORKFLOWS",
  "ACCOUNTING_INTEGRATIONS",
  "EMPLOYEE_SELF_SERVICE_APP",
] as const;

export type TeamComposition = (typeof TEAM_COMPOSITIONS)[number];
export type CompanyHeadcount = (typeof COMPANY_HEADCOUNTS)[number];
export type StartTimeline = (typeof START_TIMELINES)[number];
export type DemoFeature = (typeof DEMO_FEATURES)[number];

export type DemoRequestPayload = {
  fullName: string;
  workEmail: string;
  phoneNumber: string;
  companyName: string;
  teamComposition: TeamComposition;
  companyHeadcount: CompanyHeadcount;
  startTimeline: StartTimeline;
  featuresOfInterest: DemoFeature[];
};

/** Standard backend response envelope. */
export type ApiEnvelope<T> = {
  status?: "success" | "fail" | "error";
  data?: T;
  message?: string;
  errors?: string[] | null;
};

export type DemoRequestResponse = ApiEnvelope<{ message: string }>;
