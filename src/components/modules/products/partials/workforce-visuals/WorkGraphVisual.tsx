import { People, Status, VisualProps } from "./WorkforceVisualPrimitives";

export function WorkGraphVisual({ className = "" }: VisualProps) {
  return (
    <div
      className={`wi-visual wi-work-graph ${className}`}
      aria-label="Illustrative work graph connecting a goal with discovery, design, implementation, delivery, and a shared outcome"
    >
      <div className="wi-heading">
        <div>
          <span className="wi-kicker">Connected work</span>
          <h3>Employee onboarding templates</h3>
        </div>
        <span className="wi-period">6 connected records</span>
      </div>
      <div className="wi-graph-canvas">
        <div className="wi-graph-node wi-node-goal">
          <span className="wi-node-stage">Goal</span>
          <span className="wi-node-logo wi-logo-bencch">b.</span>
          <h4>Improve employee onboarding</h4>
          <small>People Experience</small>
          <Status>On track</Status>
        </div>
        <div className="wi-graph-branch">
          <div className="wi-graph-node">
            <span className="wi-node-stage">Discovery</span>
            <span className="wi-node-logo">N</span>
            <h4>
              Turn feedback
              <br />
              into a feature
            </h4>
            <small>18 customer requests</small>
            <span className="wi-node-owner">Product + Customer Success</span>
          </div>
          <div className="wi-graph-node">
            <span className="wi-node-stage">Design</span>
            <span className="wi-node-logo wi-logo-design">F</span>
            <h4>
              Design the
              <br />
              template builder
            </h4>
            <small>Ready for development</small>
            <span className="wi-node-owner">Product Design + Maya</span>
          </div>
        </div>
        <div className="wi-graph-node wi-node-build">
          <span className="wi-node-stage">Implementation</span>
          <span className="wi-node-logo wi-logo-code">&lt;/&gt;</span>
          <h4>
            Build & review
            <br />
            the feature
          </h4>
          <small>PR #1042 · PEOPLE-142</small>
          <Status>Merged</Status>
        </div>
        <div className="wi-graph-node wi-node-release">
          <span className="wi-node-stage">Delivery</span>
          <span className="wi-node-logo">▲</span>
          <h4>
            Test, pilot
            <br />& release
          </h4>
          <small>Production · v2.8</small>
          <Status>Released</Status>
        </div>
        <div className="wi-graph-node wi-node-outcome">
          <span className="wi-node-stage">Outcome</span>
          <span className="wi-node-logo wi-logo-bencch">↗</span>
          <h4>
            Less admin.
            <br />
            Faster onboarding.
          </h4>
          <strong className="wi-node-result">
            25 → 10 <small>min</small>
          </strong>
          <span className="wi-node-owner">12 HR teams in the pilot</span>
        </div>
      </div>
      <div className="wi-graph-footer">
        <span>One initiative. A shared story.</span>
        <People initials={["MP", "NB", "DK", "EW"]} />
        <span>Product, Design, Engineering & customer teams</span>
      </div>
    </div>
  );
}
