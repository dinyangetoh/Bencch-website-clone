import { Progress, People, Status, VisualProps } from "./WorkforceVisualPrimitives";
import { companyMetrics, companyTeams } from "@/contents/WorkforceVisualsData";

export function CompanyVisual({ className = "" }: VisualProps) {
  return (
    <div
      className={`wi-visual wi-company ${className}`}
      aria-label="Illustrative company intelligence overview"
    >
      <div className="wi-heading">
        <div>
          <span className="wi-kicker">Your organization, connected</span>
          <h3>Company Intelligence</h3>
        </div>
        <span className="wi-period">Q4 2026</span>
      </div>
      <div className="wi-company-metrics">
        {companyMetrics.map((item) => (
          <div key={item.label}>
            <span>{item.label}</span>
            <strong>{item.value}</strong>
            <small>{item.note}</small>
          </div>
        ))}
      </div>
      <div className="wi-brief">
        <span className="wi-sparkle" aria-hidden="true">
          ✦
        </span>
        <div>
          <strong>Your company, in context</strong>
          <p>
            Engineering shipped onboarding templates. Sales advanced the
            enterprise pipeline. Support improved resolution outcomes.
          </p>
        </div>
        <span className="wi-brief-label">Company brief</span>
      </div>
      <div className="wi-team-cards">
        {companyTeams.map((team) => (
          <div key={team.name}>
            <div className="wi-row">
              <strong>{team.name}</strong>
              <span aria-hidden="true">↗</span>
            </div>
            <small>{team.goals}</small>
            <div className="wi-row wi-team-progress">
              <span>Goal progress</span>
              <b>{team.value}%</b>
            </div>
            <Progress value={team.value} />
            <div className="wi-row wi-team-footer">
              <People initials={team.initials} />
              <span>Shared outcomes</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
