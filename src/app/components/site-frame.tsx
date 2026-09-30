"use client";
import { usePathname } from "next/navigation";
import { Header, Footer } from "./site-chrome";
import { PageMotion } from "./page-motion";
export function SiteFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Header key={pathname} />
      {children}
      <Footer />
      <PageMotion key={`motion-${pathname}`} />
    </>
  );
}
