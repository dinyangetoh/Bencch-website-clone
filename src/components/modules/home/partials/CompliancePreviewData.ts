export const employees = [
  { name: "David Kim", role: "DevOps Engineer", avatar: "david", type: "Employee of Record" },
  { name: "James Smith", role: "Systems Analyst", avatar: "james", type: "Contractor" },
  { name: "Noah Wilson", role: "Frontend Developer", avatar: "noah", type: "Contractor" },
] as const;

export type ComplianceFiling = {
  label: string;
  detail: string;
  index: number;
};

export const COMPLIANCE_FILINGS: ComplianceFiling[] = [
  { label: "PAYE tax", detail: "Tax filing", index: 0 },
  { label: "Pension", detail: "Pension filing", index: 1 },
];
