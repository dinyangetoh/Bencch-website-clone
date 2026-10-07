import type { Metadata } from "next";
import Link from "next/link";
import { Artwork } from "@/components/ui/Artwork";
import { GetStarted } from "@/components/ui/GetStarted";
import { WorkforceFeatureArt } from "@/components/modules/products/partials/workforce-visuals";
import { TeamGoalMap } from "@/components/modules/products/partials/TeamGoalMap";
import { FAQs } from "@/components/modules/common/FAQs";

export const metadata: Metadata = {
  title: "Workforce Intelligence",
  description: "Gain powerful insights into your global workforce, track goals, and optimize team performance.",
};

export default function Page() {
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
