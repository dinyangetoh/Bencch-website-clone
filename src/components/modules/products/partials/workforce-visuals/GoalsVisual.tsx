import { Progress, People, Status, VisualProps } from "./WorkforceVisualPrimitives";

export function GoalsVisual({ className = "" }: VisualProps) {
  return (
    <div
      className={`wi-visual wi-goals ${className}`}
      aria-label="Illustrative goals and key results"
    >
      <div className="wi-heading">
        <div>
          <span className="wi-kicker">
            Shared ownership. Measurable outcomes.
          </span>
          <h3>Goals & key results</h3>
        </div>
        <span className="wi-count">11 goals</span>
      </div>
      <div className="wi-filter-row">
        <span className="wi-filter-active">All goals</span>
        <span>Engineering</span>
        <span>Q4 2026</span>
      </div>
      <div className="wi-goal-card">
        <div className="wi-row">
          <span className="wi-goal-icon" aria-hidden="true">
            ◎
          </span>
          <Status>On track</Status>
        </div>
        <h4>Improve employee onboarding</h4>
        <p>Maya Patel · People Experience</p>
        <div className="wi-row wi-goal-progress">
          <span>Goal progress</span>
          <strong>
            78<span>%</span>
          </strong>
        </div>
        <Progress value={78} />
        <div className="wi-key-result">
          <span aria-hidden="true">✓</span>
          <div>
            <strong>Reduce onboarding setup time</strong>
            <small>25 minutes → 10 minutes</small>
          </div>
          <span className="wi-achieved">Achieved</span>
        </div>
        <div className="wi-row wi-goal-bottom">
          <People initials={["MP", "NB", "DK"]} />
          <small>Due Dec 31 · P1</small>
        </div>
      </div>
      <div className="wi-goal-secondary">
        <div>
          <strong>Complete platform migration</strong>
          <span>Platform Team · 2 key results</span>
        </div>
        <div>
          <Status tone="amber">Needs attention</Status>
          <b>68%</b>
        </div>
      </div>
    </div>
  );
}
