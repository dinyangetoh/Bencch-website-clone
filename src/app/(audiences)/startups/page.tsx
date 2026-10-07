import type { Metadata } from "next";
import { AudiencePage } from "@/components/modules/audiences/AudiencePage";

export const metadata: Metadata = {
  title: "For Startups & Growing Teams",
  description: "Scale your team globally without the administrative overhead. We handle the compliance.",
};
export default function Page() {
  return <AudiencePage route="startups" />;
}
