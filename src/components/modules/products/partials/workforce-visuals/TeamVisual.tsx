import { Progress, People, Status, VisualProps } from "./WorkforceVisualPrimitives";

export function TeamVisual({ className = "" }: VisualProps) {
  return (
    <div
      className={`wi-visual wi-team ${className}`}
      aria-label="Illustrative Engineering team goal health"
    >
      <div className="wi-heading">
        <div>
          <span className="wi-kicker">Team intelligence</span>
          <h3>Engineering, at a glance</h3>
        </div>
        <span className="wi-period">Q4 2026</span>
      </div>
      <div className="wi-team-health">
        <div
          className="wi-donut"
          role="img"
          aria-label="8 objectives: 5 on track, 2 need attention, 1 at risk"
        >
          <div>
            <strong>8</strong>
            <span>objectives</span>
          </div>
        </div>
        <div className="wi-health-legend">
          <div>
            <Status>On track</Status>
            <strong>5</strong>
          </div>
          <div>
            <Status tone="amber">Needs attention</Status>
            <strong>2</strong>
          </div>
          <div>
            <Status tone="red">At risk</Status>
            <strong>1</strong>
          </div>
        </div>
      </div>
      <div className="wi-team-summary">
        <div>
          <span>Overall progress</span>
          <strong>70%</strong>
        </div>
        <div>
          <span>Active initiatives</span>
          <strong>13</strong>
        </div>
        <div>
          <span>Priority blockers</span>
          <strong>3</strong>
        </div>
      </div>
      <div className="wi-mini-goal">
        <div className="wi-row">
          <strong>Improve employee onboarding</strong>
          <b>78%</b>
        </div>
        <Progress value={78} />
        <div className="wi-row">
          <People />
          <Status>On track</Status>
        </div>
      </div>
      <div className="wi-context-note">
        <span aria-hidden="true">✦</span>
        <p>See the progress. Understand what’s behind it.</p>
      </div>
    </div>
  );
}
