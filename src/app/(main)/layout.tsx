import { SiteFrame } from "@/components/modules/common/SiteFrame";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <SiteFrame>{children}</SiteFrame>;
}
