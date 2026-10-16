"use client";
import { useState } from "react";
import faqs from "@/data/faqs.json";

export function FAQs({ route }: { route: keyof typeof faqs }) {
  const [activeFaq, setActiveFaq] = useState<string | null>(
    faqs[route]?.[0]?.question || null,
  );

  return (
    <section className="page-faq container">
      <div className="section-heading" data-reveal="up">
        {route === "pricing" && (
          <p className="eyebrow">Frequently Asked Questions</p>
        )}
        <h2>{route === "pricing" ? "Pricing FAQs" : "Common FAQs"}</h2>
      </div>
      <div className="faq-grid">
        {[0, 1].map((column) => (
          <div key={column}>
            {faqs[route]
              .slice(
                column * Math.ceil(faqs[route].length / 2),
                (column + 1) * Math.ceil(faqs[route].length / 2),
              )
              .map((item) => (
                <details
                  className="faq-item"
                  key={item.question}
                  open={activeFaq === item.question}
                  data-reveal="up"
                >
                  <summary
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveFaq(
                        activeFaq === item.question ? null : item.question,
                      );
                    }}
                  >
                    {item.question}
                    <span aria-hidden="true">+</span>
                  </summary>
                  <p>{item.answer}</p>
                </details>
              ))}
          </div>
        ))}
      </div>
    </section>
  );
}
