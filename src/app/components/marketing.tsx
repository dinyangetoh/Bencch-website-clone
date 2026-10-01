import Image from "next/image";
import { TeamGoalMap } from "./team-goal-map";
import { PayrollFeaturePreview } from "./payroll-visuals";
import Link from "next/link";
import reference from "../data/reference.json";
import faqs from "../data/faqs.json";
import { Artwork, GetStarted } from "./site-chrome";
import { WorkforceFeatureArt } from "./workforce-visuals";
export type MarketingRoute = keyof typeof reference;
export function Picture({
  file,
  alt = "",
  className = "",
  eager = false,
}: {
  file: string;
  alt?: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <Image
      src={`/assets/${file}`}
      alt={alt}
      width={1000}
      height={1000}
      unoptimized
      loading={eager ? "eager" : "lazy"}
      className={className}
    />
  );
}
export function DemoButton({ label = "Request a Demo" }: { label?: string }) {
  return (
    <Link className="button" href="/get-started">
      {label}
      <span aria-hidden="true" className="arrow">
        →
      </span>
    </Link>
  );
}
export function BrandStrip() {
  return (
    <div className="brand-strip container" data-reveal="up">
      <p>Trusted by 5+ million people at companies like</p>
      <div>
        {[
          "SoaPRo0jq2nrOtJY6ja9fqRyyY.svg",
          "U4vU4snbqYi3SE8MApOTWXkPCs.svg",
          "ew03tJnLMVEXD4cwN2nFlymH9mE.svg",
          "p2zcZlHdhXHZ4tbrgKmZc9Wc.svg",
        ].map((file, i) => (
          <Picture
            key={file}
            file={file}
            alt={["Quixana", "Aethera", "Zenithia", "Lumessa"][i]}
          />
        ))}
      </div>
    </div>
  );
}
export function PageCTA() {
  return (
    <section className="page-cta container">
      <div data-reveal="up">
        <p className="eyebrow">Analytics and Reporting</p>
        <h2>
          Grow Your Team,
          <br />
          Grow Your Business
        </h2>
        <p>
          Streamline HR processes and empower your team with our products.
          Effortlessly manage employee data, and more.
        </p>
        <DemoButton label="Book a Demo" />
      </div>
      <div className="page-cta-art" data-reveal="scale" data-damping="30">
        <Artwork name="efficiency" />
        <Artwork name="payments" />
        <Artwork name="businesses" />
      </div>
    </section>
  );
}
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
const portraits: Record<string, string[]> = {
  "product-global-payroll": [
    "vkqDA2mpWRrXXwGBYp2Gu5ONk.webp",
    "MzFEolB87wSpDqM7ki19GmBHtQ.webp",
  ],
  startups: [
    "a1ROUneUWjqsjkCAHF3xM5w1pw.webp",
    "AN8CNcwVKQty8cvIEgJcl3yFiI.webp",
  ],
  consulting: [
    "B5hViPsbuFauLa5UA2p3bwBHzQ.webp",
    "IVNZFhcGLGvwzkTdIASqGUg2Dd4.webp",
  ],
  talent: [
    "Wm9pU6vUMqSxw8AkUnjdPAoT8x0.webp",
    "LBH3iJbvoYcCf96v24EYjIEdVXk.webp",
  ],
};
function SplitHero({ route }: { route: MarketingRoute }) {
  const content = reference[route];
  const photos = portraits[route];
  return (
    <section className="split-hero">
      <div className="container split-hero-inner">
        <div className="split-hero-copy">
          <h1 data-reveal="headline">{content[0].text}</h1>
          <p data-reveal="up" data-delay="100">
            {content[1].text}
          </p>
          <GetStarted arrow />
          <div className="customer-rating">
            <div>
              {[
                "tZu8lZzPY0OOCLnuvI8pxyA.webp",
                "KwMHbRZPpQQXS0U39uRR8lXEVc.webp",
                "Ycj8k0i2b0IXWO83cNJpp1sfQk.webp",
              ].map((file) => (
                <Picture file={file} key={file} />
              ))}
            </div>
            <div>
              <strong>
                4.8 <span aria-label="5 stars">★★★★★</span>
              </strong>
              <small>325k Satisfied Customers</small>
            </div>
          </div>
        </div>
        <div className="portrait-stage" data-reveal="right">
          <Picture file={photos[0]} className="portrait-main" eager />
          <Picture
            file="OlMfqbnJXkQ48YsVbiMpqzxC2fc.webp"
            className="portrait-pie"
          />
          <Picture file={photos[1]} className="portrait-payment" />
          <Picture
            file="untT5e6jjDNorWkII3DSutfDa8.webp"
            className="portrait-payroll"
          />
        </div>
      </div>
    </section>
  );
}
const audienceImages: Record<string, string[]> = {
  startups: [
    "LSe3DIOd59TRMhQT4XNPhy9o.webp",
    "XbKeciOxtUQhtnxAWIyQBl2FXQ.webp",
    "K8d7SdAXzGNHVteGeZ5YXoP6eLs.webp",
    "g7TaJt1C8mrPlY8hIUxGj7NUM.webp",
  ],
  consulting: [
    "ZGMMyJJWb8MHBkwSPPUiUBxjIk.webp",
    "cYhu8dMsdNAyblkVeTTYTantU.webp",
    "NonfRwhyH4DYvEQ0gJsbU2EfgQ.webp",
    "oTu1k0onypTRYEENxkem7W3Fcqc.webp",
  ],
  talent: [
    "BFOimGRxDqf5FpWIFEiLnAwrB0.webp",
    "ZegkShNaKNwsbdwsdQq4yjBDHTk.webp",
    "7gVQPECbDCSd69iL5LYBBRSkc.webp",
    "2fMDyfNq9WDib3ie3GtSzJogJRo.webp",
  ],
};
export function AudiencePage({
  route,
}: {
  route: "startups" | "consulting" | "talent";
}) {
  const text = reference[route];
  const start = text.findIndex((t) => t.tag === "h2");
  return (
    <>
      <SplitHero route={route} />
      {route === "talent" && <BrandStrip />}
      <section className="audience-features container">
        <div className="audience-intro">
          <h2 data-reveal="up">{text[start].text}</h2>
          <GetStarted arrow />
        </div>
        <div>
          {audienceImages[route].map((file, i) => (
            <article className="audience-feature" key={file} data-reveal="up">
              <Picture file={file} />
              <div>
                <h3>{text[start + 1 + i * 2].text}</h3>
                <p>{text[start + 2 + i * 2].text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      {route === "talent" && (
        <FeatureRow
          title="Support that grows with your business"
          description="Get expert help as your needs become more complex. From new markets to payroll questions, our team provides practical support tailored to the way your business is growing."
          image="3xawJe6N9a6yto2WhIF7srnOOQk.webp"
          eyebrow="24/7 support"
        />
      )}
      <FAQs route={route} />
      <PageCTA />
    </>
  );
}
export function FeatureRow({
  title,
  description,
  bullets = [],
  image,
  reverse = false,
  yellow = false,
  eyebrow,
}: {
  title: string;
  description: string;
  bullets?: string[];
  image: string;
  reverse?: boolean;
  yellow?: boolean;
  eyebrow?: string;
}) {
  return (
    <section className={`feature-row ${yellow ? "feature-yellow" : ""}`}>
      <div
        className={`container feature-row-inner ${reverse ? "feature-reverse" : ""}`}
      >
        <div data-reveal={reverse ? "right" : "left"}>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2>{title}</h2>
          <p>{description}</p>
          {bullets.length > 0 && (
            <ul className="feature-checks">
              {bullets.map((text) => (
                <li key={text}>
                  <span aria-hidden="true">✓</span>
                  {text}
                </li>
              ))}
            </ul>
          )}
          <GetStarted arrow />
        </div>
        <div
          className="feature-picture"
          data-reveal={reverse ? "left" : "right"}
        >
          <Picture file={image} />
        </div>
      </div>
    </section>
  );
}
export function EorPage() {
  const text = reference["product-eor"];
  return (
    <>
      <section className="center-hero container">
        <h1 data-reveal="headline">{text[0].text}</h1>
        <p data-reveal="up">{text[1].text}</p>
        <GetStarted arrow />
        <div className="eor-hero-art" data-reveal="scale">
          <Picture
            file="nCLsjWI11Apu1QFV7f8vNK04M.webp"
            alt="Employee payroll overview"
          />
        </div>
      </section>
      <BrandStrip />
      <section className="payroll-steps container">
        <h2 data-reveal="up">From gross pay to net pay, on autopilot</h2>
        <div>
          {[
            "UUrVVTEa8vhbGma6IWn4XSI3Q.webp",
            "MemKdUm4jnnfZBQBPdbUGhV3PGk.webp",
            "NDsJFJCbBeoewpTbHVOyRsrzkpM.webp",
          ].map((image, i) => (
            <article key={image} data-reveal="up" data-delay={i * 100}>
              <Picture file={image} />
              <h3>{text[5 + i * 2].text}</h3>
              <p>{text[6 + i * 2].text}</p>
            </article>
          ))}
        </div>
      </section>
      {[
        "8QSCjzGiUuhc8sv9JarNM8uFo.webp",
        "G6g6wRYlDekHUdI2gXBunOJohY.webp",
        "ggssXu8z4DIIkjqzzOldFfibGo.webp",
      ].map((image, i) => {
        const start = 11 + i * 5;
        return (
          <FeatureRow
            key={image}
            title={text[start].text}
            description={text[start + 1].text}
            bullets={text.slice(start + 2, start + 5).map((t) => t.text)}
            image={image}
            reverse={i % 2 === 1}
          />
        );
      })}
      <FAQs route="product-eor" />
      <PageCTA />
    </>
  );
}
export function IntelligencePage() {
  return (
    <div className="wf-home-layout">
      <section className="hero wf-home-hero">
        <div className="container">
          <div className="hero-copy">
            <Link className="announcement" href="/get-started">
              <span className="announcement-badge">NEW</span>
              <span className="announcement-text">
                Introducing Workforce Intelligence
              </span>
            </Link>
            <h1 data-reveal="headline">
              See the work.
              <br />
              Understand the impact.
            </h1>
            <p className="hero-description" data-reveal="up" data-delay="200">
              Connect the tools your team works in. Bencch’s agent brings the
              work together so you can understand contributions, track goals,
              and see the impact behind every outcome.
            </p>
            <div className="benefits">
              <p>
                <span className="check">
                  <Artwork name="check" />
                </span>
                Goals, people & outcomes
              </p>
              <p>
                <span className="check">
                  <Artwork name="check" />
                </span>
                Insights with context
              </p>
            </div>
            <GetStarted />
          </div>
          <div
            className="wf-hero-art"
            aria-label="Workforce Intelligence product previews"
          >
            <div data-reveal="right" data-delay="100">
              <WorkforceFeatureArt kind="people" />
            </div>
            <div data-reveal="up" data-delay="200">
              <WorkforceFeatureArt kind="goals" />
            </div>
            <div data-reveal="left" data-delay="300">
              <WorkforceFeatureArt kind="progress" />
            </div>
          </div>
        </div>
      </section>
      <section
        className="audiences container wf-home-audiences"
        aria-labelledby="wf-audiences-heading"
      >
        <h2 id="wf-audiences-heading" data-reveal="up">
          A shared view for every part of your team
        </h2>
        <div className="audience-grid">
          {[
            {
              title: "For company leaders",
              icon: "startup" as const,
              text: "See progress across your organization and focus attention on the objectives and dependencies that need support.",
            },
            {
              title: "For team leads",
              icon: "consulting" as const,
              text: "Understand what changed, recognize contributions, and connect day-to-day work to your team’s most important goals.",
            },
            {
              title: "For your people",
              icon: "recruiting" as const,
              text: "Give every contribution context. See the collaboration, shared outcomes, and meaningful work behind the results.",
            },
          ].map((item, i) => (
            <article key={item.title} data-reveal="up" data-delay={i * 100}>
              <h3>
                <Artwork name={item.icon} />
                {item.title}
              </h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section
        className="features container wf-home-features"
        id="product-tour"
        aria-labelledby="wf-features-heading"
      >
        <h2 id="wf-features-heading" data-reveal="up">
          Everything you need to understand
          <br className="desktop-break" /> your team’s impact in one place
        </h2>
        <div className="feature-grid">
          <article
            className="feature-card wf-goals-feature"
            id="goals"
            data-reveal="right"
            data-damping="40"
          >
            <p className="eyebrow">Goals & key results</p>
            <h3>Keep every team aligned</h3>
            <p>
              Bring objectives, measurable results, and contributors together.
              Track progress and see which goals need a little support.
            </p>
            <div className="wf-feature-art">
              <WorkforceFeatureArt kind="goals" />
            </div>
          </article>
          <article
            className="feature-card wf-people-feature"
            id="contributions"
            data-reveal="left"
            data-damping="40"
          >
            <p className="eyebrow">People & contributions</p>
            <h3>Give good work its context</h3>
            <p>
              See what people contributed, who they collaborated with, and how
              their work helped move a shared goal forward.
            </p>
            <div className="wf-feature-art">
              <WorkforceFeatureArt kind="people" />
            </div>
          </article>
        </div>
        <article className="wide-feature wf-integrations-feature" id="connected-tools" data-reveal="up" data-damping="40">
          <div className="wide-feature-copy">
            <p className="eyebrow"><Artwork name="sparkle" /> Connected tools</p>
            <h3>Your tools. One informed agent.</h3>
            <p>Connect Slack, GitHub, Jira, Notion, HubSpot, and Linear. Your agent uses conversations, project updates, code, documents, and customer activity to understand the work your team has done.</p>
            <GetStarted variant="button-dark" arrow />
          </div>
          <div className="wf-wide-art"><WorkforceFeatureArt kind="connections" /></div>
        </article>
        <article
          className="wide-feature cross-border wf-connected-feature"
          id="work-graph"
          data-reveal="up"
          data-damping="40"
        >
          <div className="wide-feature-copy">
            <p className="eyebrow">
              <Artwork name="sparkle" />
              Connected work
            </p>
            <h3>The story behind every outcome</h3>
            <p>
              See how each person’s work connects to a shared team goal.
              Bring contributions from your connected tools into one view,
              follow the collaboration, and understand what moves progress forward.
            </p>
            <GetStarted variant="button-brown" arrow />
          </div>
          <TeamGoalMap />
        </article>
        <article
          className="wide-feature intelligence wf-ai-feature"
          id="ask-ai"
          data-reveal="up"
          data-damping="40"
        >
          <div className="wide-feature-copy">
            <p className="eyebrow">
              <Artwork name="sparkle" />
              AI-powered context
            </p>
            <h3>
              Ask a question.
              <br />
              Get the bigger picture.
            </h3>
            <p>
              Explore what changed, which goals need attention, and what’s
              blocking the team. Your agent draws on connected tools and links
              answers to the source records behind them.
            </p>
            <GetStarted variant="button-dark" arrow />
          </div>
          <div className="wf-wide-art">
            <WorkforceFeatureArt kind="ai" />
          </div>
        </article>
        <p className="wf-preview-note">
          Product illustrations use sample connections, goals, contributions,
          and agent responses.
        </p>
      </section>
      <section
        className="workflow container wf-home-workflow"
        aria-labelledby="wf-workflow-heading"
      >
        <div className="wf-workflow-art" data-reveal="left">
          <WorkforceFeatureArt kind="brief" />
        </div>
        <div>
          <h2 id="wf-workflow-heading" data-reveal="up">
            From connected tools
            <br />
            to everyday impact
          </h2>
          <p className="workflow-intro">
            Give your agent the context to turn everyday work into a shared
            understanding of progress.
          </p>
          <div className="wf-workflow-steps">
            {[
              {
                title: "Connect your work tools",
                text: "Bring together the tools your team already uses, from Slack conversations and GitHub pull requests to Jira issues and Notion docs.",
              },
              {
                title: "Let your agent connect the work",
                text: "The agent uses information from connected tools to bring work, contributors, and goals into context.",
              },
              {
                title: "Understand the outcome",
                text: "Follow the evidence, recognize collaboration, and give meaningful work the context it deserves.",
              },
            ].map((step, i) => (
              <details key={step.title} open={i === 0}>
                <summary>
                  <span>0{i + 1}</span>
                  {step.title}
                  <b aria-hidden="true">+</b>
                </summary>
                <p>{step.text}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <FAQs route="product-workforce-intelligence" />
      <section className="closing-section wf-home-closing">
        <div className="closing container">
          <div className="closing-copy">
            <p className="closing-eyebrow" data-reveal="up">
              One shared view of your workforce
            </p>
            <h2 data-reveal="up" data-delay="100">
              See your team’s
              <br />
              impact more clearly
            </h2>
            <p data-reveal="up" data-delay="200">
              Bring goals, contributions, and shared outcomes together with
              Bencch.
            </p>
            <div data-reveal="up" data-delay="300">
              <GetStarted variant="button-light" arrow />
            </div>
          </div>
          <div className="wf-closing-art" data-reveal="scale" data-damping="30">
            <WorkforceFeatureArt kind="progress" />
          </div>
        </div>
      </section>
    </div>
  );
}
export function GlobalPayrollPage() {
  const text = reference["product-global-payroll"];
  const first = text.findIndex((t) => t.text === "Flexible payroll");
  return (
    <>
      <SplitHero route="product-global-payroll" />
      <section className="global-features container">
        {([
          "flexible", "global", "smart", "insights",
        ] as const).map((kind, i) => {
          const titles = [
            "Flexible payroll",
            "Global payments",
            "Smart payroll",
            "Payroll insights",
          ];
          const index = text.findIndex((t) => t.text === titles[i]);
          return (
            <article key={kind} data-reveal="up">
              <span className="step-number">{i + 1}</span>
              <h2>{text[index]?.text || text[first].text}</h2>
              <p>{text[index + 1].text}</p>
              <PayrollFeaturePreview kind={kind} />
            </article>
          );
        })}
      </section>
      <FeatureRow
        title="Better payroll experience"
        description="Your team gets paid on time, directly into their bank accounts, with the same clear, reliable experience, wherever they work."
        bullets={[
          "Direct payments to local and international bank accounts",
          "Reliable payment dates, every cycle",
          "Payslips generated and delivered automatically",
          "Your payroll data stays secure",
        ]}
        image="H31AUwrSjCCYeMzLIX5yx07jecw.webp"
      />
      <section className="comparison container">
        {[false, true].map((withBencch) => (
          <article
            className={withBencch ? "with-bencch" : ""}
            key={String(withBencch)}
            data-reveal={withBencch ? "right" : "left"}
          >
            <h2>{withBencch ? "With Bencch" : "Without Bencch"}</h2>
            <p>
              {withBencch
                ? "Your entire team runs through one connected platform."
                : "Running payroll for a mixed team often means stitching together separate tools for local payroll, global payroll, and contractor payments."}
            </p>
            <ul>
              {(withBencch
                ? [
                    "Manage global teams and employees from one payroll system.",
                    "Settle team members in their preferred currency.",
                    "See payroll costs clearly across every team.",
                    "Pay contractors globally with a clear, consistent payroll experience.",
                  ]
                : [
                    "More tool management than payroll work.",
                    "Multiple payroll tools, workflows, approvals, and reports to manage.",
                    "Separate tools, fees, and admin time add up to payroll costs.",
                    "Different worker types and timelines make payroll harder to track.",
                  ]
              ).map((t) => (
                <li key={t}>
                  <span aria-hidden="true">{withBencch ? "✓" : "×"}</span>
                  {t}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>
      <FAQs route="product-global-payroll" />
      <PageCTA />
    </>
  );
}
export function PlatformStats() {
  return (
    <section className="platform-stats container">
      <div className="section-heading" data-reveal="up">
        <h2>
          A management platform
          <br />
          to help you succeed
        </h2>
        <p>
          Simplify your workforce&apos;s time management with our intuitive HR
          Management.
        </p>
        <GetStarted arrow />
      </div>
      <div className="stat-panels">
        <article data-reveal="left">
          <h3>
            160+ <span>countries</span>
          </h3>
          <div className="country-marquee" aria-hidden="true">
            {[0, 1].map((n) => (
              <div key={n}>
                {[
                  "cjQ1jZzH0hXEgRKImISyklXUw.svg",
                  "w1sdQuUVfTZWzFLJ9MqDABpKPGg.svg",
                  "U9xmsQCax9FQCNLq1s3fWitHh4.svg",
                  "T4r5y8nAKvyUQXGgWksEI1agrw.svg",
                  "NqoSDnqZu2TXzrzZCFr7KFk2o0.svg",
                  "kBQfXw0CzjvAjqEHyAGCd6M9WHA.svg",
                ].map((file) => (
                  <Picture file={file} key={file} />
                ))}
              </div>
            ))}
          </div>
        </article>
        <article data-reveal="right">
          <h3>
            12M <span>secured users</span>
          </h3>
          <Picture file="Z45sSGzKiH1mQ3ATvhKDZeSoFvg.svg" />
        </article>
      </div>
    </section>
  );
}
