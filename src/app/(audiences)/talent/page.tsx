import type { Metadata } from "next";
import { AudiencePage } from "@/components/modules/audiences/AudiencePage";

export const metadata: Metadata = {
  title: "For Talent Outsourcing",
  description: "Deploy talent anywhere. We manage the payroll, benefits, and local regulations.",
};
export default function Page() {
  return <AudiencePage route="talent" />;
}
