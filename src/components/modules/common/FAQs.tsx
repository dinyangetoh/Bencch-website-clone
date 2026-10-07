import faqs from "@/data/faqs.json";

export function FAQs({ route }: { route: keyof typeof faqs }) {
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
              .map((item, index) => (
                <details
                  className="faq-item"
                  key={item.question}
                  open={column === 0 && index === 0}
                  data-reveal="up"
                >
                  <summary>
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
