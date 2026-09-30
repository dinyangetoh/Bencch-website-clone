"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import posts from "../data/posts.json";
import { Picture, DemoButton } from "./marketing";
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
export function PostCards({ items = posts }: { items?: typeof posts }) {
  return (
    <div className="blog-grid">
      {items.map((post) => (
        <article className="blog-card" key={post.slug}>
          <Link href={`/blog/${post.slug}`}>
            <div className="blog-image">
              <Picture file={post.image} alt="" />
            </div>
            <h2>{post.title}</h2>
          </Link>
          <p>{post.description}</p>
          <time>{post.date}</time>
        </article>
      ))}
    </div>
  );
}
export function BlogSearch() {
  const [query, setQuery] = useState("");
  const filtered = posts.filter((p) =>
    `${p.title} ${p.description}`
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <div className="blog-search">
        <label className="sr-only" htmlFor="blog-search">
          Search articles
        </label>
        <span aria-hidden="true">⌕</span>
        <input
          id="blog-search"
          type="search"
          placeholder="Search any blog"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <section className="container blog-results" aria-label="Articles">
        <p className="sr-only" role="status">
          {filtered.length} articles found
        </p>
        {filtered.length ? (
          <PostCards items={filtered} />
        ) : (
          <div className="empty-search">
            <h2>No articles found</h2>
            <p>Try another topic or clear your search.</p>
            <button className="button" onClick={() => setQuery("")}>
              View all articles
            </button>
          </div>
        )}
      </section>
    </>
  );
}
const featureOptions = [
  "Global Payroll & Multi-Currency",
  "Contractor Management",
  "Employer of Record (EOR)",
  "Local Payroll & Bulk Runs",
  "Managed Tax & Pension Remittance",
  "Approval Workflows",
  "Accounting Integrations",
  "Employee Self-Service App",
];
export function LeadForm({ kind }: { kind: "demo" | "contact" }) {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;
    if (!endpoint) {
      setStatus(
        "Online submissions aren’t available yet. Your details have not been sent.",
      );
      return;
    }
    setBusy(true);
    setStatus("");
    const values = new FormData(form);
    const payload = {
      kind,
      ...Object.fromEntries(values.entries()),
      features: values.getAll("features"),
    };
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error("Submission failed");
      setStatus(
        "Thank you. Your request has been sent. Our team will be in touch.",
      );
      form.reset();
    } catch {
      setStatus("Your request could not be sent. Please try again later.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <form className="lead-form" onSubmit={submit}>
      <div className="form-grid">
        {(kind === "demo"
          ? [
              ["Full Name", "fullName", "text", "Your full name", "name"],
              ["Work Email", "email", "email", "you@company.com", "email"],
              ["Phone Number", "phone", "tel", "+1 (555) 000-0000", "tel"],
              ["Company Name", "company", "text", "Acme Corp", "organization"],
            ]
          : [
              [
                "First Name",
                "firstName",
                "text",
                "Your first name",
                "given-name",
              ],
              [
                "Last Name",
                "lastName",
                "text",
                "Your last name",
                "family-name",
              ],
              ["Email Address", "email", "email", "you@company.com", "email"],
              ["Subject", "subject", "text", "How can we help?", "off"],
            ]
        ).map(([label, name, type, placeholder, autoComplete]) => (
          <label key={name}>
            {label}
            <span aria-hidden="true"> *</span>
            <input
              required
              name={name}
              type={type}
              placeholder={placeholder}
              autoComplete={autoComplete}
              maxLength={200}
            />
          </label>
        ))}
        {kind === "demo" ? (
          <>
            <label className="form-full">
              Team Composition <span aria-hidden="true">*</span>
              <select required name="teamComposition" defaultValue="">
                <option value="" disabled>
                  Please select
                </option>
                {[
                  "International Contractors",
                  "Full-time Global (EOR)",
                  "Local Employees only",
                  "Mix of Local & Global team",
                ].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>
            <label>
              Company Headcount <span aria-hidden="true">*</span>
              <select name="headcount" required defaultValue="">
                <option value="" disabled>
                  Please select
                </option>
                {["1–10", "11–50", "51–200", "201–500", "500+"].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>
            <label>
              How soon are you looking to start?{" "}
              <span aria-hidden="true">*</span>
              <select name="timeline" required defaultValue="">
                <option value="" disabled>
                  Please select
                </option>
                {[
                  "Immediately (Within 2 weeks)",
                  "Within 1 month",
                  "Within 1–3 months",
                  "Just researching/exploring",
                ].map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>
            <fieldset className="form-full">
              <legend>
                What features are you interested in? (Select all that apply)
              </legend>
              <div className="checkbox-grid">
                {featureOptions.map((v) => (
                  <label key={v}>
                    <input type="checkbox" name="features" value={v} />
                    {v}
                  </label>
                ))}
              </div>
            </fieldset>
          </>
        ) : (
          <label className="form-full">
            Message <span aria-hidden="true">*</span>
            <textarea
              required
              name="message"
              placeholder="Tell us how we can help"
              rows={6}
              maxLength={5000}
            />
          </label>
        )}
      </div>
      <button className="button" type="submit" disabled={busy}>
        {busy ? "Sending…" : kind === "demo" ? "Book a Demo" : "Send a message"}
        <span className="arrow" aria-hidden="true">
          →
        </span>
      </button>
      <p className="form-notice" role="status">
        {status ||
          (!process.env.NEXT_PUBLIC_CONTACT_ENDPOINT
            ? "Online submissions are not available yet."
            : "")}
      </p>
    </form>
  );
}
