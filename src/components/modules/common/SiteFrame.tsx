"use client";
import { usePathname } from "next/navigation";
import { Header } from "@/components/modules/common/Header";
import { Footer } from "@/components/modules/common/Footer";
import { PageMotion } from "./page-motion";

export function SiteFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <>
      <Header key={pathname} />
      {children}
      <Footer />
      <PageMotion key={`motion-${pathname}`} />
    </>
  );
}
