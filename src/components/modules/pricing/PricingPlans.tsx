"use client";
import { useState } from "react";
import { DemoButton } from "@/components/ui/DemoButton";
import { PRICING_REGIONS, getPricingPlans } from "@/contents/PricingData";

export function PricingPlans() {
  const [region, setRegion] = useState(PRICING_REGIONS[0]);
  return (
    <>
      <div className="pricing-tabs" role="group" aria-label="Team location">
        {PRICING_REGIONS.map((label) => (
          <button
            key={label}
            aria-pressed={region === label}
            onClick={() => setRegion(label)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="pricing-grid container">
        {getPricingPlans(region).map((plan, i) => (
          <article
            className={`pricing-card ${i === 1 ? "pricing-light" : ""}`}
            key={plan.title}
            data-reveal="up"
            data-delay={i * 100}
          >
            <h2>{plan.title}</h2>
            <p>{plan.subtitle}</p>
            <ul>
              {plan.features.map((feature) => (
                <li key={feature}>
                  <span aria-hidden="true">✓</span>
                  {feature}
                </li>
              ))}
            </ul>
            <DemoButton />
          </article>
        ))}
      </div>
    </>
  );
}
