import type { Metadata } from "next";
import { AudienceLayout } from "@/components/modules/common/AudienceLayout";

export const metadata: Metadata = {
  title: "For Talent Outsourcing",
  description:
    "Deploy talent anywhere. We manage the payroll, benefits, and local regulations.",
};
export default function Page() {
  return <AudienceLayout route="talent" />;
}
