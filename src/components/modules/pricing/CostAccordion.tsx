"use client";
import { useState } from "react";

export function CostAccordion() {
  const [active, setActive] = useState(0);
  const items = [
    {
      title: "Breakdown by any dimension",
      text: "Slice total payroll cost by team, country, role, department, or engagement type. See where your workforce budget is going without assembling a single spreadsheet.",
    },
    {
      title: "Period-over-period comparison",
      text: "Compare payroll costs across pay cycles and see how your workforce spending changes over time.",
    },
    {
      title: "Currency normalisation",
      text: "View payroll costs across currencies in one consistent reporting currency.",
    },
    {
      title: "Tax liability by jurisdiction",
      text: "See tax obligations broken down by jurisdiction alongside your payroll costs.",
    },
  ];
  return (
    <div className="cost-accordion">
      {items.map((item, i) => (
        <div key={item.title}>
          <button
            aria-expanded={active === i}
            aria-controls={`cost-${i}`}
            onClick={() => setActive(active === i ? -1 : i)}
          >
            {item.title}
            <span aria-hidden="true">{active === i ? "−" : "+"}</span>
          </button>
          <p id={`cost-${i}`} hidden={active !== i}>
            {item.text}
          </p>
        </div>
      ))}
    </div>
  );
}
