import { VisualProps } from "./WorkforceVisualPrimitives";

export function ContributionVisual({ className = "" }: VisualProps) {
  return (
    <div
      className={`wi-visual wi-contribution ${className}`}
      aria-label="Illustrative contribution summary for Maya Patel"
    >
      <div className="wi-person-heading">
        <span className="wi-person-avatar">MP</span>
        <div>
          <h3>Maya Patel</h3>
          <p>Software Engineer · People Experience</p>
        </div>
        <span className="wi-person-mark" aria-hidden="true">
          ✦
        </span>
      </div>
      <div className="wi-contribution-brief">
        <span className="wi-kicker">✦ Contribution summary</span>
        <h4>
          From customer need
          <br />
          to a better onboarding experience.
        </h4>
        <p>
          Built the template builder and task-assignment APIs. Collaborated with
          Product, Design, QA, and Customer Success to bring it to pilot teams.
        </p>
      </div>
      <div className="wi-impact">
        <div>
          <span>Onboarding setup time</span>
          <strong>
            <s>25 min</s>
            <i aria-hidden="true">→</i>10 min
          </strong>
        </div>
        <span className="wi-impact-badge">↓ 60%</span>
      </div>
      <div className="wi-collaboration">
        <span>Shared impact</span>
        <div>
          <span>Product</span>
          <span>Design</span>
          <span>Engineering</span>
          <span>Customer Success</span>
        </div>
      </div>
      <div className="wi-row wi-person-footer">
        <span>Linked goal</span>
        <strong>
          Employee onboarding <span aria-hidden="true">↗</span>
        </strong>
      </div>
    </div>
  );
}
