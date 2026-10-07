import type { Metadata } from "next";
import { AudiencePage } from "@/components/modules/audiences/AudiencePage";

export const metadata: Metadata = {
  title: "For Tech Consulting",
  description: "Manage complex deployments, contractors, and international billing with ease.",
};
export default function Page() {
  return <AudiencePage route="consulting" />;
}
