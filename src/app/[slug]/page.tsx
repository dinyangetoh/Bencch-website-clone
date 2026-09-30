import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  AudiencePage,
  EorPage,
  IntelligencePage,
  GlobalPayrollPage,
  PageCTA,
  FAQs,
  PlatformStats,
  DemoButton,
} from "../components/marketing";
import {
  BlogSearch,
  PricingPlans,
  LeadForm,
} from "../components/page-interactions";
import legal from "../data/legal.json";
import reference from "../data/reference.json";
import { RichText } from "../components/rich-text";
const titles: Record<string, string> = {
  "product-global-payroll": "Global Payroll",
  "product-eor": "Employer of Record",
  "product-workforce-intelligence": "Workforce Intelligence",
  startups: "Startups & Growing Teams",
  consulting: "Tech Consulting",
  talent: "Talent Outsourcing Firms",
  pricing: "Pricing",
  "get-started": "Schedule a Demo",
  blog: "Blogs & News",
  "contact-02": "Contact Us",
  terms: "Terms & Conditions",
  privacy: "Privacy Policies",
};
export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(titles).map((slug) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: `${titles[slug] || "Page not found"} | Bencch`,
    description:
      slug in reference
        ? reference[slug as keyof typeof reference][1].text
        : `${titles[slug]} — Bencch payroll and workforce management.`,
  };
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!titles[slug]) notFound();
  let content;
  switch (slug) {
    case "startups":
    case "consulting":
    case "talent":
      content = <AudiencePage route={slug} />;
      break;
    case "product-global-payroll":
      content = <GlobalPayrollPage />;
      break;
    case "product-eor":
      content = <EorPage />;
      break;
    case "product-workforce-intelligence":
      content = <IntelligencePage />;
      break;
    case "pricing":
      content = (
        <>
          <section className="page-heading container">
            <h1 data-reveal="headline">Transparent and simple pricing</h1>
            <p>
              No setup fees, hidden charges, or minimum spend. Start when you’re
              ready and cancel anytime.
            </p>
          </section>
          <PricingPlans />
          <PlatformStats />
          <FAQs route="pricing" />
          <PageCTA />
        </>
      );
      break;
    case "get-started":
      content = (
        <section className="demo-section container">
          <div className="demo-card">
            <h1 data-reveal="headline">Schedule A Personalized Demo</h1>
            <p>
              See how Bencch simplifies global payroll, contractors, and
              statutory compliance.
            </p>
            <LeadForm kind="demo" />
          </div>
        </section>
      );
      break;
    case "blog":
      content = (
        <>
          <section className="page-heading blog-heading container">
            <h1 data-reveal="headline">Blogs &amp; News</h1>
            <p>
              Streamline HR processes and empower your team with our products.
              Effortlessly manage employee data, and more.
            </p>
          </section>
          <BlogSearch />
          <PlatformStats />
          <PageCTA />
        </>
      );
      break;
    case "contact-02":
      content = (
        <>
          <section className="page-heading container">
            <h1 data-reveal="headline">Contact Us</h1>
            <p>
              Streamline HR processes and empower your team with our products.
              Effortlessly manage employee data, and more.
            </p>
          </section>
          <section className="contact-layout container">
            <div>
              <article className="contact-card" data-reveal="up">
                <h2>Speak to someone in sales</h2>
                <p>
                  Find out how Bencch can help you manage payroll and support
                  your growing team.
                </p>
                <DemoButton label="Book an Appointment" />
              </article>
              <article className="contact-card" data-reveal="up">
                <h2>Contact our team</h2>
                <p>
                  Have a question about Bencch? Tell us what you need help with
                  using the message form.
                </p>
                <a className="button" href="#contact-form">
                  Send a Message <span aria-hidden="true">→</span>
                </a>
              </article>
            </div>
            <div id="contact-form">
              <h2>Send us a message</h2>
              <LeadForm kind="contact" />
            </div>
          </section>
          <PageCTA />
        </>
      );
      break;
    case "terms":
    case "privacy":
      content = (
        <>
          <section className="page-heading container">
            <h1 data-reveal="headline">{titles[slug]}</h1>
            <p>Last Updated: 04 Feb, 2024</p>
          </section>
          <article className="legal-copy rich-text">
            <RichText
              blocks={legal[slug].filter(
                (b) => !b.text.startsWith("Last Updated"),
              )}
            />
          </article>
          <PageCTA />
        </>
      );
      break;
  }
  return (
    <main id="main-content" className={`inner-page page-${slug}`}>
      {content}
    </main>
  );
}
