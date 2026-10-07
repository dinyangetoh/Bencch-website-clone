export const PRICING_REGIONS = ["Nigeria-based teams", "Global teams"];

export const BASE_FEATURES = [
  "Payroll management",
  "Payroll monitoring and reporting",
  "Bonus and deduction management",
  "Payment records",
  "Core support",
];

export const getPricingPlans = (region: string) => [
  { title: "Starter Plan", subtitle: "20–100 people", features: BASE_FEATURES },
  {
    title: "Enterprise Plan",
    subtitle: "100+ people",
    features: [
      ...BASE_FEATURES.slice(0, 4),
      region === "Nigeria-based teams" ? "Dedicated support" : "Core support",
    ],
  },
  {
    title: "Global Contractors",
    subtitle: "For teams managing contractors across countries.",
    features: [
      "Contractor payroll automation",
      "Global payroll management",
      "USD and local currency payout support",
      "Reporting across teams and entities",
      "Core support",
    ],
  },
];
