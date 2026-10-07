import Link from "next/link";
import { Artwork } from "@/components/ui/Artwork";
import { GetStarted } from "@/components/ui/GetStarted";
import { CompliancePreview } from "./CompliancePreview";
import { WorkforceFeatureArt } from "@/components/modules/products/partials/workforce-visuals";
import { HomeMetrics } from "./HomeMetrics";

export function HomeFeatures() {
  return (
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
          <div className="compliance-art compliance-interactive-art">
            <CompliancePreview />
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
        <HomeMetrics />
      </article>
      <article
        className="wide-feature intelligence home-workforce-feature"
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
            Connect company goals, team progress, and individual
            contributions. See what’s moving forward, where support is
            needed, and the evidence behind every shared outcome.
          </p>
          <Link
            href="/product-workforce-intelligence"
            className="button button-dark"
          >
            Explore Workforce Intelligence{" "}
            <span className="arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
        <div className="home-workforce-shot">
          <WorkforceFeatureArt kind="progress" />
          <span>Team intelligence · Demo workspace</span>
        </div>
      </article>
    </section>
  );
}
