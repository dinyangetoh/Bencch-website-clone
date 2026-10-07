"use client";

import { useState } from "react";
import { Artwork } from "@/components/ui/Artwork";

const steps = [
  {
    title: "Invite your team",
    description:
      "Add team members individually or upload a bulk list. Each person gets a personal link to enter their own bank details, tax ID, and documents.",
  },
  {
    title: "Set compensation & schedules",
    description:
      "Set each team member’s compensation structure and payroll schedule, whether weekly, biweekly, or monthly.",
  },
  {
    title: "We calculate everything",
    description:
      "Gross pay, income tax, pension contributions, and other statutory requirements are calculated automatically based on where each person works. You get a clear breakdown before any payment is processed.",
  },
  {
    title: "Approve & Everyone gets paid",
    description:
      "Payments are sent directly to bank accounts, payslips are delivered automatically, and your team can get back to work.",
  },
];

export function HomeWorkflow() {
  const [active, setActive] = useState(0);
  return (
    <section className="workflow container" aria-labelledby="workflow-heading">
      <div className="team-photo">
        <Artwork
          name="team"
          alt="Team members working together around a table"
        />
      </div>
      <div className="workflow-content">
        <h2 id="workflow-heading" data-reveal="up" data-damping="40">
          Run payroll in less time
        </h2>
        <p className="workflow-intro" data-reveal="up" data-delay="200">
          Streamline HR processes and empower your team with our products.
          Facilitate manage employee data.
        </p>
        <div className="steps">
          {steps.map((step, index) => (
            <div
              key={step.title}
              className={`step ${active === index ? "active" : ""}`}
            >
              <h3>
                <button
                  id={`step-trigger-${index}`}
                  onClick={() => setActive(active === index ? -1 : index)}
                  aria-expanded={active === index}
                  aria-controls={`step-panel-${index}`}
                >
                  <span className="step-number">0{index + 1}.</span>
                  <span>{step.title}</span>
                </button>
              </h3>
              <div
                id={`step-panel-${index}`}
                role="region"
                aria-labelledby={`step-trigger-${index}`}
                hidden={active !== index}
              >
                <p>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
