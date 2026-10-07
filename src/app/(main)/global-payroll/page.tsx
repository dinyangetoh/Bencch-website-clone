import type { Metadata } from "next";
import reference from "@/data/reference.json";
import { Picture } from "@/components/ui/Picture";
import { FeatureRow } from "@/components/modules/common/FeatureRow";
import { FAQs } from "@/components/modules/common/FAQs";
import { PageCTA } from "@/components/modules/common/PageCTA";
import { PayrollFeaturePreview } from "@/components/modules/products/partials/PayrollFeaturePreview";
import { MarketingHero } from "@/components/modules/common/MarketingHero";

import {
  PAYROLL_FEATURE_KINDS,
  PAYROLL_FEATURE_TITLES,
  BETTER_PAYROLL_EXPERIENCE_BULLETS,
  COMPARISON_WITH_BENCCH,
  COMPARISON_WITHOUT_BENCCH,
} from "@/contents/GlobalPayrollData";

export const metadata: Metadata = {
  title: "Global Payroll",
  description: "Pay your distributed team across borders with accuracy, speed, and full compliance.",
};

export default function Page() {
  const text = reference["global-payroll"];
  const first = text.findIndex((t) => t.text === "Flexible payroll");
  return (
    <>
      <MarketingHero route="global-payroll" />
      <section className="global-features container">
        {PAYROLL_FEATURE_KINDS.map((kind, i) => {
          const titles = PAYROLL_FEATURE_TITLES;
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
        bullets={BETTER_PAYROLL_EXPERIENCE_BULLETS}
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
              {(withBencch ? COMPARISON_WITH_BENCCH : COMPARISON_WITHOUT_BENCCH).map((t) => (
                <li key={t}>
                  <span aria-hidden="true">{withBencch ? "✓" : "×"}</span>
                  {t}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>
      <FAQs route="global-payroll" />
      <PageCTA />
    </>
  );
}

