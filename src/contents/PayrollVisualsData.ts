export type GlobalPayment = {
  avatar: string;
  name: string;
  currency: string;
  amount: string;
};

export const GLOBAL_PAYMENTS: GlobalPayment[] = [
  { avatar: "contributor-maya", name: "Maya", currency: "NGN", amount: "₦1,250,000" },
  { avatar: "contributor-david", name: "David", currency: "USD", amount: "$2,400.00" },
  { avatar: "contributor-nina", name: "Nina", currency: "GBP", amount: "£1,850.00" },
];

export type PayrollControl = {
  title: string;
  detail: string;
  on: boolean;
};

export const PAYROLL_CONTROLS: PayrollControl[] = [
  { title: "Automatic payments", detail: "Run on your payment date", on: true },
  { title: "Approval required", detail: "Review before processing", on: true },
  { title: "Manual payouts", detail: "Manage payments individually", on: false },
];
