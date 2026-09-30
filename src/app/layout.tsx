import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bencch — Payroll your team can count on",
  description:
    "Run payroll across borders with accuracy and control. Onboard your team, manage approvals, and handle payroll payments from a single platform.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
