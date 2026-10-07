import type { Metadata } from "next";
import "./globals.css";
import "./marketing.css";
import "./workforce.css";
import { SiteFrame } from "@/components/modules/common/SiteFrame";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://bencch.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Bencch | Global Payroll & HR Platform",
    template: "Bencch | %s",
  },
  description:
    "Run payroll across borders with accuracy and control. Onboard your team, manage approvals, and handle payroll payments from a single platform.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    title: "Bencch | Global Payroll & HR Platform",
    description:
      "Run payroll across borders with accuracy and control. Onboard your team, manage approvals, and handle payroll payments from a single platform.",
    siteName: "Bencch",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Bencch Global Payroll",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bencch — Global Payroll & HR Platform",
    description:
      "Run payroll across borders with accuracy and control. Onboard your team, manage approvals, and handle payroll payments from a single platform.",
    images: ["/og-image.png"],
    creator: "@bencch",
  },
  alternates: {
    canonical: SITE_URL,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body>
        <SiteFrame>{children}</SiteFrame>
      </body>
    </html>
  );
}
