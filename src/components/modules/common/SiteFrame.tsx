"use client";
import { usePathname } from "next/navigation";
import { Header } from "@/components/modules/common/Header";
import { Footer } from "@/components/modules/common/Footer";
import { ScrollAnimationObserver } from "./ScrollAnimationObserver";

export function SiteFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <>
      <Header key={pathname} />
      {children}
      <Footer />
      <ScrollAnimationObserver key={`motion-${pathname}`} />
    </>
  );
}
