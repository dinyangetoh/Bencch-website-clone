import type { Metadata } from "next";
import reference from "@/data/reference.json";
import { Picture } from "@/components/ui/Picture";
import { FeatureRow } from "@/components/modules/common/FeatureRow";
import { FAQs } from "@/components/modules/common/FAQs";
import { PageCTA } from "@/components/modules/common/PageCTA";
import { PayrollFeaturePreview } from "@/components/modules/products/partials/PayrollVisuals";
import { SplitHero } from "@/components/modules/audiences/AudiencePage";

export const metadata: Metadata = {
  title: "Global Payroll",
  description: "Pay your distributed team across borders with accuracy, speed, and full compliance.",
};

export default function Page() {
  const text = reference["product-global-payroll"];
  const first = text.findIndex((t) => t.text === "Flexible payroll");
  return (
    <>
      <SplitHero route="product-global-payroll" />
      <section className="global-features container">
        {([
          "flexible", "global", "smart", "insights",
        ] as const).map((kind, i) => {
          const titles = [
            "Flexible payroll",
            "Global payments",
            "Smart payroll",
            "Payroll insights",
          ];
          const index = text.findIndex((t) => t.text === titles[i]);
          return (
            <article key={kind} data-reveal="up">
              <span className="step-number">{i + 1}</span>
              <h2>{text[index]?.text || text[first].text}</h2>
              <p>{text[index + 1].text}</p>
              <PayrollFeaturePreview kind={kind} />
            </article>
          );
        })}
      </section>
      <FeatureRow
        title="Better payroll experience"
        description="Your team gets paid on time, directly into their bank accounts, with the same clear, reliable experience, wherever they work."
        bullets={[
          "Direct payments to local and international bank accounts",
          "Reliable payment dates, every cycle",
          "Payslips generated and delivered automatically",
          "Your payroll data stays secure",
        ]}
        image="H31AUwrSjCCYeMzLIX5yx07jecw.webp"
      />
      <section className="comparison container">
        {[false, true].map((withBencch) => (
          <article
            className={withBencch ? "with-bencch" : ""}
            key={String(withBencch)}
            data-reveal={withBencch ? "right" : "left"}
          >
            <h2>{withBencch ? "With Bencch" : "Without Bencch"}</h2>
            <p>
              {withBencch
                ? "Your entire team runs through one connected platform."
                : "Running payroll for a mixed team often means stitching together separate tools for local payroll, global payroll, and contractor payments."}
            </p>
            <ul>
              {(withBencch
                ? [
                    "Manage global teams and employees from one payroll system.",
                    "Settle team members in their preferred currency.",
                    "See payroll costs clearly across every team.",
                    "Pay contractors globally with a clear, consistent payroll experience.",
                  ]
                : [
                    "More tool management than payroll work.",
                    "Multiple payroll tools, workflows, approvals, and reports to manage.",
                    "Separate tools, fees, and admin time add up to payroll costs.",
                    "Different worker types and timelines make payroll harder to track.",
                  ]
              ).map((t) => (
                <li key={t}>
                  <span aria-hidden="true">{withBencch ? "✓" : "×"}</span>
                  {t}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>
      <FAQs route="product-global-payroll" />
      <PageCTA />
    </>
  );
}
