"use client";

import { WorkforceVisual } from "./workforce-visuals";
import { useRef, useState, type KeyboardEvent } from "react";

const views = [
  {
    id: "company",
    label: "Company overview",
    title: "A shared view of progress across your organization",
    description:
      "Bring team objectives, goal progress, company briefs, and blockers into one view.",
    alt: "Bencch Company Intelligence showing team objectives, overall goal progress, tracked blockers and a company brief.",
  },
  {
    id: "team",
    label: "Team intelligence",
    title: "See where each team needs support",
    description:
      "Explore objective and key-result health, active initiatives, and the context behind your team’s progress.",
    alt: "Engineering Intelligence dashboard with objective and key-result health charts and goal filters.",
  },
  {
    id: "goals",
    label: "Goals & key results",
    title: "Turn shared objectives into measurable results",
    description:
      "Review goals across teams, see contributors and due dates, and focus on objectives that need attention.",
    alt: "Bencch Goals view with cross-team objectives, contributors, progress bars and status filters.",
  },
  {
    id: "person",
    label: "Contributions",
    title: "Understand the people and collaboration behind the work",
    description:
      "See contribution summaries, current focus, linked goals, and shared impact in context.",
    alt: "Maya Patel’s demo contribution summary with current focus, goals, collaboration and outcomes.",
  },
  {
    id: "graph",
    label: "Work graph",
    title: "Follow the work from customer need to shared impact",
    description:
      "Trace an initiative through discovery, design, implementation, delivery, and its outcome.",
    alt: "Connected work graph linking an onboarding goal with Notion discovery, Figma design, GitHub implementation, Vercel delivery and the shared outcome.",
  },
];

export function WorkforceShowcase() {
  const [selected, setSelected] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const view = views[selected];
  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % views.length;
    else if (event.key === "ArrowLeft")
      next = (index - 1 + views.length) % views.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = views.length - 1;
    else return;
    event.preventDefault();
    setSelected(next);
    buttons.current[next]?.focus();
  }
  return (
    <section
      className="workforce-showcase container"
      id="product-tour"
      aria-label="Explore Workforce Intelligence"
    >
      <div
        className="workforce-tabs"
        role="tablist"
        aria-label="Workforce Intelligence screens"
      >
        {views.map((item, index) => (
          <button
            key={item.id}
            ref={(node) => {
              buttons.current[index] = node;
            }}
            id={`workforce-tab-${item.id}`}
            role="tab"
            type="button"
            aria-selected={selected === index}
            aria-controls={`workforce-panel-${item.id}`}
            tabIndex={selected === index ? 0 : -1}
            onClick={() => setSelected(index)}
            onKeyDown={(event) => navigate(event, index)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id={`workforce-panel-${view.id}`}
        aria-labelledby={`workforce-tab-${view.id}`}
        tabIndex={0}
        className="workforce-tab-panel"
      >
        <div className="product-window">
          <div className="product-window-bar" aria-hidden="true">
            <span className="window-dots">
              <i />
              <i />
              <i />
            </span>
            <span>Bencch / {view.label}</span>
            <span className="window-demo">Demo workspace</span>
          </div>
          <WorkforceVisual key={view.id} name={view.id} />
        </div>
        <div className="workforce-caption">
          <div>
            <h2>{view.title}</h2>
            <p>{view.description}</p>
          </div>
          <span>Product preview · Illustrative data</span>
        </div>
      </div>
    </section>
  );
}
