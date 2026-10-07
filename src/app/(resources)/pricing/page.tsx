import type { Metadata } from "next";
import { PricingPlans } from "@/components/modules/pricing/PricingPlans";
import { LeadForm } from "@/components/modules/common/LeadForm";
import { FAQs } from "@/components/modules/common/FAQs";
import { PlatformStats } from "@/components/modules/products/PlatformStats";
import { PageCTA } from "@/components/modules/common/PageCTA";

export const metadata: Metadata = {
  title: "Pricing & Plans",
  description: "Transparent pricing for global payroll, EOR, and workforce management. Find the right plan for your team.",
};

export default function PricingPage() {
  return (
    <main id="main-content" className="inner-page page-pricing">
      <section className="page-heading container">
        <h1 data-reveal="headline">Transparent and simple pricing</h1>
        <p>
          No setup fees, hidden charges, or minimum spend. Start when you’re
          ready and cancel anytime.
        </p>
      </section>
      <PricingPlans />
      <PlatformStats />
      <FAQs route="pricing" />
      <PageCTA />
    </main>
  );
}
