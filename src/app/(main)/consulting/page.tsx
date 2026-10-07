import type { Metadata } from "next";
import { AudienceLayout } from "@/components/modules/common/AudienceLayout";

export const metadata: Metadata = {
  title: "For Tech Consulting",
  description: "Manage complex deployments, contractors, and international billing with ease.",
};
export default function Page() {
  return <AudienceLayout route="consulting" />;
}
