"use client";
import { useState } from "react";
import { DemoButton } from "@/components/ui/DemoButton";

export function PricingPlans() {
  const [region, setRegion] = useState("Nigeria-based teams");
  const features = [
    "Payroll management",
    "Payroll monitoring and reporting",
    "Bonus and deduction management",
    "Payment records",
    "Core support",
  ];
  return (
    <>
      <div className="pricing-tabs" role="group" aria-label="Team location">
        {["Nigeria-based teams", "Global teams"].map((label) => (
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
        {[
          { title: "Starter Plan", subtitle: "20–100 people", features },
          {
            title: "Enterprise Plan",
            subtitle: "100+ people",
            features: [
              ...features.slice(0, 4),
              region === "Nigeria-based teams"
                ? "Dedicated support"
                : "Core support",
            ],
          },
          {
            title: "Global Contractors",
            subtitle: "For teams managing contractors across countries.",
            features: [
              "Contractor payroll automation",
              "Global payroll management",
              "USD and local currency payout support",
              "Reporting across teams and entities",
              "Core support",
            ],
          },
        ].map((plan, i) => (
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
