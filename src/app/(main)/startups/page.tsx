import type { Metadata } from "next";
import { AudienceLayout } from "@/components/modules/common/AudienceLayout";

export const metadata: Metadata = {
  title: "For Startups & Growing Teams",
  description:
    "Scale your team globally without the administrative overhead. We handle the compliance.",
};
export default function Page() {
  return <AudienceLayout route="startups" />;
}
