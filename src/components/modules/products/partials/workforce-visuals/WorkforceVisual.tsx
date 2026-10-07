import { VisualProps } from "./WorkforceVisualPrimitives";
import { CompanyVisual } from "./CompanyVisual";
import { TeamVisual } from "./TeamVisual";
import { GoalsVisual } from "./GoalsVisual";
import { ContributionVisual } from "./ContributionVisual";
import { WorkGraphVisual } from "./WorkGraphVisual";
import { CopilotVisual } from "./CopilotVisual";

export function WorkforceVisual({
  name,
  className = "",
}: VisualProps & { name: string }) {
  if (name === "team") return <TeamVisual className={className} />;
  if (name === "goals") return <GoalsVisual className={className} />;
  if (name === "person") return <ContributionVisual className={className} />;
  if (name === "graph") return <WorkGraphVisual className={className} />;
  if (name === "copilot") return <CopilotVisual className={className} />;
  return <CompanyVisual className={className} />;
}

export function WorkforceTeaser({ team = false }: { team?: boolean }) {
  return (
    <div className="wi-teaser" aria-hidden="true">
      <div>
        <span>{team ? "Team objectives" : "Company progress"}</span>
        <b>{team ? "8" : "73%"}</b>
      </div>
      <div className="wi-teaser-bars">
        {[60, 80, 48, 94, 73, 88, 96].map((n, i) => (
          <i key={i} style={{ height: `${n}%` }} />
        ))}
      </div>
      <div>
        <span>
          <i />
          On track
        </span>
        <span>Q4 2026</span>
      </div>
    </div>
  );
}
