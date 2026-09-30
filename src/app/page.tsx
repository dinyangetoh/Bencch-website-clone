"use client";

import Image from "next/image";
import Link from "next/link";
import { PageMotion } from "./components/page-motion";
import { useEffect, useRef, useState } from "react";

const reference = "https://diverse-favorites-791671.framer.app";
const destination = (path: string) => `${reference}/${path}`;
const assets = {
  logo: "uG0mDNeyfereFC5Wr6xjlhs7eg.svg",
  check: "MyiDDflDtjFcAfWe5CVCsnys0g.svg",
  employee: "yFzlHpajsR524y7PlIQMrYpN850.png",
  payroll: "6QtsIhAIAVoKvwfFGdNHetokxFM.png",
  people: "G8vp6plF6q5q1s9bLjyorsefMbc.png",
  startup: "9goUU5SCmJvViFQFlsoPTHlmHU.svg",
  recruiting: "DFOLh8TRefk34cGFTrMIt6NgGfQ.svg",
  consulting: "emIlChuEefnDHww31YKwC2izfRw.svg",
  amount: "jyjlrn6GoxA7Wb6M81j6MQeM78.png",
  sent: "5MLRIvXIn4HEL1Jt3fyXeiSgVc.png",
  sparkle: "BZnzPImkkguKpjAOjhd9wS5L9s.svg",
  deduction: "okLNQ3mLuOOkFwTafhXUtVbDc.png",
  taxes: "ssRQDfcSvHLkpENsS2GEM0CLxlw.png",
  pension: "DDkhJ57YoMp2D7OvCq3bvPgKDu4.png",
  total: "8mNkvkPsCUjZbGW0cr1QGzls.png",
  eor: "o5LRWZYQOs6MiWibGVnpttV6hQ.png",
  contractors: "DOutdl58L0nZFJgqn32UMgp0ZQ.png",
  headcount: "TtlAElxJBsKPQwq6p6OzAHjWx14.png",
  workforce: "OdsagmNF7bqWXsTYC1soWGNtiE.png",
  team: "0rXsrgUyLJJcTDf7VwTDpfLBU.png",
  lumessa: "p2zcZlHdhXHZ4tbrgKmZc9Wc.svg",
  brooklyn: "eufoPAVGlMndPb5sykcYMOFNMBg.png",
  novadex: "kA3gzNH3FvjqzXoerZp7GCoLF4.svg",
  martin: "fPn1gWhaKrYhJsxgG938ycJe0.png",
  previous: "pVM7DjPG5m63mqxYceDKwviS0s.svg",
  next: "CX2shO6yPsn06NCh6nU0d4flu1M.svg",
  efficiency: "oWQCTNGUHHV8rVfeVNqfxqf14tg.png",
  payments: "YeHkkYFO1804FFzpVuTM79OTqU.png",
  businesses: "ENZsfF6p6wCJE1UsU2iOxuy8jI.png",
};

type AssetName = keyof typeof assets;
function Artwork({
  name,
  alt = "",
  className = "",
  eager = false,
  reveal,
  delay = 0,
}: {
  name: AssetName;
  alt?: string;
  className?: string;
  eager?: boolean;
  reveal?: "up" | "scale";
  delay?: number;
}) {
  return (
    <Image
      src={`/assets/${assets[name]}`}
      alt={alt}
      width={1000}
      height={1000}
      unoptimized
      loading={eager ? "eager" : "lazy"}
      className={className}
      data-reveal={reveal}
      data-delay={delay}
      data-damping={reveal === "scale" ? 30 : undefined}
    />
  );
}
function GetStarted({
  variant = "",
  arrow = false,
}: {
  variant?: string;
  arrow?: boolean;
}) {
  return (
    <a className={`button ${variant}`} href={destination("get-started")}>
      Get Started
      {arrow && (
        <span className="arrow" aria-hidden="true">
          →
        </span>
      )}
    </a>
  );
}
const productLinks = [
  ["Global Payroll", "product-global-payroll"],
  ["Employer of Record", "product-eor"],
  ["Workforce Intelligence", "product-workforce-intelligence"],
];
const audienceLinks = [
  ["Startups & Growing Teams", "startups"],
  ["Tech Consulting", "consulting"],
  ["Talent Outsourcing Firms", "talent"],
];

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    function dismiss(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) {
        setDropdown(null);
        setMobileOpen(false);
      }
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setDropdown(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  return (
    <header className="site-header" ref={header}>
      <div className="navigation">
        <Link className="brand" href="/" aria-label="Bencch home">
          <Artwork name="logo" alt="Bencch" eager />
        </Link>
        <button
          className={`menu-toggle ${mobileOpen ? "is-open" : ""}`}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-controls="main-navigation"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav
          id="main-navigation"
          className={mobileOpen ? "nav-links is-open" : "nav-links"}
          aria-label="Main navigation"
        >
          {[
            ["Products", productLinks],
            ["Who we serve", audienceLinks],
          ].map(([label, links]) => (
            <div className="nav-dropdown" key={label as string}>
              <button
                className="nav-trigger"
                aria-expanded={dropdown === label}
                aria-controls={
                  label === "Products" ? "products-menu" : "audience-menu"
                }
                onClick={() =>
                  setDropdown(dropdown === label ? null : (label as string))
                }
              >
                {label as string}
                <span className="chevron" aria-hidden="true" />
              </button>
              <div
                className="dropdown-panel"
                id={label === "Products" ? "products-menu" : "audience-menu"}
                hidden={dropdown !== label}
              >
                {(links as string[][]).map(([text, path]) => (
                  <a key={path} href={destination(path)}>
                    {text}
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>
          ))}
          <a href={destination("pricing")}>Pricing</a>
          <a href={destination("about")}>About</a>
          <a href={destination("contact-01")}>Resources</a>
          <div className="nav-actions">
            <a
              className="button button-outline"
              href="https://bencch-dashboard.collectwire-dev.com/"
            >
              Log in
            </a>
            <GetStarted />
          </div>
        </nav>
      </div>
    </header>
  );
}

const audiences: { title: string; description: string; icon: AssetName }[] = [
  {
    title: "Startups & Growing Teams",
    description:
      "You’re growing fast and hiring faster. Set up payroll in minutes, scale with your team, and keep operations running while you focus on the business.",
    icon: "startup",
  },
  {
    title: "Recruiting Firms",
    description:
      "Manage payroll across clients, contracts, and billing setups in one system, so complexity doesn’t turn into costly errors.",
    icon: "recruiting",
  },
  {
    title: "Tech consulting",
    description:
      "Got remote talents in three time zones, a mix of contractors and full-timers, and a finance team of one. Bencch was built for teams like yours.",
    icon: "consulting",
  },
];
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
function Workflow() {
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
const testimonials: {
  quote: string;
  name: string;
  role: string;
  logo: AssetName;
  avatar: AssetName;
  brand: string;
}[] = [
  {
    quote:
      '"It\'s intuitive, efficient, and has saved us countless hours. Our team can focus on what really matters."',
    name: "Brooklyn Lean",
    role: "Founder, Lumessa",
    logo: "lumessa",
    avatar: "brooklyn",
    brand: "Lumessa",
  },
  {
    quote:
      '"Optimize is super easy to edit. We\'ve built the website and launched it in the fastest time we ever could!"',
    name: "Martin Bekar",
    role: "Co-Founder, Digdon",
    logo: "novadex",
    avatar: "martin",
    brand: "Novadex",
  },
];
function Testimonials() {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];
  function change(direction: number) {
    setIndex(
      (value) =>
        (value + direction + testimonials.length) % testimonials.length,
    );
  }
  return (
    <section
      className="testimonials container"
      data-reveal="up"
      data-damping="40"
      aria-label="Customer testimonials"
      aria-roledescription="carousel"
    >
      <button
        className="carousel-arrow previous"
        onClick={() => change(-1)}
        aria-label="Previous testimonial"
      >
        <Artwork name="previous" />
      </button>
      <div
        className="testimonial-content"
        aria-live="polite"
        aria-atomic="true"
      >
        <Artwork
          name={current.logo}
          alt={current.brand}
          className="testimonial-logo"
        />
        <blockquote>{current.quote}</blockquote>
        <div className="customer">
          <Artwork name={current.avatar} alt="" />
          <div>
            <p>{current.name}</p>
            <span>{current.role}</span>
          </div>
        </div>
      </div>
      <button
        className="carousel-arrow next"
        onClick={() => change(1)}
        aria-label="Next testimonial"
      >
        <Artwork name="next" />
      </button>
    </section>
  );
}
function Metrics({ intelligence = false }: { intelligence?: boolean }) {
  return (
    <div
      className="metrics-art"
      aria-label={
        intelligence
          ? "Workforce headcount dashboard"
          : "Payroll totals and deductions dashboard"
      }
    >
      <div className="metric-stack">
        {(intelligence
          ? ["eor", "contractors", "headcount"]
          : ["deduction", "taxes", "pension"]
        ).map((name) => (
          <Artwork key={name} name={name as AssetName} />
        ))}
      </div>
      <Artwork
        name={intelligence ? "workforce" : "total"}
        className="metric-chart"
      />
    </div>
  );
}
function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <div className="footer-brand" data-reveal="up">
          <Link href="/" aria-label="Bencch home">
            <Artwork name="logo" alt="Bencch" />
          </Link>
          <p>Start building your insights hub with lightweight analysis.</p>
          <div className="social-links">
            <a href="https://www.facebook.com" aria-label="Facebook">
              <span aria-hidden="true">f</span>
            </a>
            <a href="https://www.twitter.com" aria-label="Twitter">
              <span aria-hidden="true">𝕏</span>
            </a>
            <a href="https://www.instagram.com" aria-label="Instagram">
              <span className="instagram-icon" aria-hidden="true" />
            </a>
            <a href="https://www.linkedin.com" aria-label="LinkedIn">
              <span aria-hidden="true">in</span>
            </a>
          </div>
        </div>
        <div className="footer-columns">
          {[
            {
              title: "Products",
              links: [...productLinks, ["Pricing", "pricing"]],
            },
            {
              title: "Company",
              links: [
                ["About", "about"],
                ["Blogs", "blog"],
                ["Contact", "contact-02"],
                [
                  "Blog Details",
                  "blog/how-to-build-an-emergency-fund-and-plan-for-the-future",
                ],
              ],
            },
            { title: "Who we serve", links: audienceLinks },
          ].map((column, index) => (
            <div
              className="footer-column"
              key={column.title}
              data-reveal="up"
              data-delay={(index + 1) * 100}
            >
              <h3>{column.title}</h3>
              {column.links.map(([text, path]) => (
                <a href={destination(path)} key={path}>
                  {text}
                </a>
              ))}
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <p>© 2026 CollectWire. All rights reserved.</p>
          <div>
            <a href={destination("terms")}>Terms of Services</a>
            <a href={destination("privacy")}>Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
export default function Home() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <PageMotion />
      <Header />
      <main id="main-content">
        <section className="hero">
          <div className="container">
            <div className="hero-copy">
              <a className="announcement" href={destination("get-started")}>
                <span className="announcement-badge">NEW</span>
                <span className="announcement-text">
                  Announcing Employee Payroll of Nigeria
                </span>
              </a>
              <h1 data-reveal="headline">
                Your team works hard,
                <br className="desktop-break" /> paying them shouldn’t be
              </h1>
              <p className="hero-description" data-reveal="up" data-delay="200">
                Run payroll across borders with accuracy and control. Onboard
                your team, manage approvals, and handle payroll payments from a
                single platform
              </p>
              <div className="benefits">
                <p>
                  <span className="check">
                    <Artwork name="check" eager />
                  </span>
                  Same day settlement
                </p>
                <p>
                  <span className="check">
                    <Artwork name="check" eager />
                  </span>
                  Even on weekends
                </p>
              </div>
              <GetStarted />
            </div>
            <div className="hero-art">
              <Artwork
                name="employee"
                alt="Employee profile with compensation, contact details, and compliance information"
                className="hero-employee"
                eager
              />
              <Artwork
                name="payroll"
                alt="Add payroll and submit a team member’s payment"
                className="hero-payroll"
                eager
              />
              <Artwork
                name="people"
                alt="Manage your people, onboarding, and payroll information"
                className="hero-people"
                eager
              />
            </div>
          </div>
        </section>
        <section
          className="audiences container"
          id="who-we-serve"
          aria-labelledby="audiences-heading"
        >
          <h2 id="audiences-heading" data-reveal="up">
            Built for workforce of all sizes
          </h2>
          <div className="audience-grid">
            {audiences.map((audience, index) => (
              <article
                key={audience.title}
                data-reveal="up"
                data-delay={[100, 200, 400][index]}
              >
                <h3>
                  <Artwork name={audience.icon} />
                  {audience.title}
                </h3>
                <p>{audience.description}</p>
              </article>
            ))}
          </div>
        </section>
        <section
          className="features container"
          id="products"
          aria-labelledby="features-heading"
        >
          <h2 id="features-heading" data-reveal="up">
            Everything you need to manage
            <br className="desktop-break" /> payroll in one place
          </h2>
          <div className="feature-grid">
            <article
              className="feature-card"
              data-reveal="right"
              data-damping="40"
            >
              <p className="eyebrow">Payroll Management</p>
              <h3>Simplify Your Payroll Process</h3>
              <p>
                Set up payroll around how your business operates. Process
                individual payments, run full-team payroll, or payment batches
                based on country, pay cycle, or worker type.
              </p>
              <div className="payroll-art">
                <Artwork name="payroll" alt="Add a payroll payment" />
                <div>
                  <Artwork name="amount" alt="Payroll amount: ₦800,000" />
                  <Artwork name="sent" alt="Transaction successfully sent" />
                </div>
              </div>
            </article>
            <article
              className="feature-card compliance"
              data-reveal="left"
              data-damping="40"
            >
              <p className="eyebrow">Taxes &amp; Employee Benefits</p>
              <h3>Reliable Compliance, Built-in</h3>
              <p>
                We go beyond just running your payroll, we calculate your taxes
                and pensions, and we file them with the right government
                agencies on time!
              </p>
              <div className="compliance-art">
                <Artwork
                  name="people"
                  alt="Employee and contractor records for reliable compliance"
                />
              </div>
            </article>
          </div>
          <article
            className="wide-feature cross-border"
            data-reveal="up"
            data-damping="40"
          >
            <div className="wide-feature-copy">
              <p className="eyebrow">
                <Artwork name="sparkle" />
                Cross Border Payroll
              </p>
              <h3>Global payroll, without stress</h3>
              <p>
                Manage payroll for your team across locations with a system
                built to keep payments smooth, accurate, and on time wherever
                they work.
              </p>
              <GetStarted variant="button-brown" arrow />
            </div>
            <Metrics />
          </article>
          <article
            className="wide-feature intelligence"
            data-reveal="up"
            data-damping="40"
          >
            <div className="wide-feature-copy">
              <p className="eyebrow">
                <Artwork name="sparkle" />
                AI-Native Enabled
              </p>
              <h3>Workforce Intelligence</h3>
              <p>
                Real-time dashboards that answer the questions your CFO keeps
                asking. Total cost by team, by country, by role, headcount
                trends, all of it without exporting a single CSV.
              </p>
              <GetStarted variant="button-dark" arrow />
            </div>
            <Metrics intelligence />
          </article>
        </section>
        <Workflow />
        <Testimonials />
        <section className="closing-section">
          <div className="closing container">
            <div className="closing-copy">
              <p className="closing-eyebrow" data-reveal="up">
                <span className="desktop-cta-copy">
                  Run payroll on one platform, globally
                </span>
                <span className="mobile-cta-copy">
                  One modern experience
                  <br /> for today&apos;s workforce
                </span>
              </p>
              <h2 data-reveal="up" data-delay="100">
                Payroll your team can count on
              </h2>
              <p data-reveal="up" data-delay="200">
                Set up in under 10 minutes and run your first payroll today.
              </p>
              <div className="closing-button" data-reveal="up" data-delay="300">
                <GetStarted variant="button-light" arrow />
              </div>
            </div>
            <div className="closing-art">
              <Artwork
                name="efficiency"
                reveal="scale"
                delay={100}
                alt="90% improvement in teamwork efficiency"
              />
              <div>
                <Artwork
                  reveal="scale"
                  delay={300}
                  name="payments"
                  alt="Team payments approval"
                />
                <Artwork
                  name="businesses"
                  reveal="scale"
                  delay={200}
                  alt="500+ businesses already joined"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
