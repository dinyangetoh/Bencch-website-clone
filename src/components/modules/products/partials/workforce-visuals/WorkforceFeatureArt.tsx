import Image from "next/image";
import { PreviewFrame, PreviewAvatar, Status, Progress } from "./WorkforceVisualPrimitives";
import { connectedTools, progressTeams, graphNodes } from "@/contents/WorkforceVisualsData";

export function WorkforceFeatureArt({
  kind,
}: {
  kind: "goals" | "people" | "progress" | "graph" | "ai" | "brief" | "connections";
}) {
  if (kind === "connections")
    return (
      <PreviewFrame kind={kind} title="Connected tools" description="Give your agent context from the tools your team uses.">
        <div className="wf-screen-inset wf-tools-grid">
          {connectedTools.map(({ id, name, detail }) => (
            <div className="wf-connected-tool" key={id}>
              <Image src={`/icons/work-tools/${id}.svg`} width={24} height={24} alt="" />
              <div><strong>{name}</strong><span>{detail}</span></div>
              <span className="wf-tool-check" aria-label="Connected">✓</span>
            </div>
          ))}
        </div>
        <div className="wf-agent-connector" aria-hidden="true">↓</div>
        <div className="wf-agent-context"><span aria-hidden="true">✦</span><div><strong>Bencch Agent</strong><p>Work signals → contributions → outcomes</p></div><Status>Connected</Status></div>
      </PreviewFrame>
    );
  if (kind === "people")
    return (
      <PreviewFrame
        kind={kind}
        title="Contribution profile"
        description="See the people, collaboration, and impact behind the work."
      >
        <div className="wf-screen-inset">
          <div className="wf-screen-person">
            <PreviewAvatar size="wf-avatar-large" />
            <div>
              <strong>Maya Patel</strong>
              <span>Software Engineer</span>
            </div>
            <Status>On track</Status>
          </div>
          <dl className="wf-screen-fields">
            <div>
              <dt>Team</dt>
              <dd>People Experience</dd>
            </div>
            <div>
              <dt>Primary goal</dt>
              <dd>Employee Onboarding</dd>
            </div>
            <div className="wf-field-wide">
              <dt>Recent contribution</dt>
              <dd>Employee onboarding templates</dd>
            </div>
            <div>
              <dt>Shared impact</dt>
              <dd className="wf-screen-link">25 min → 10 min</dd>
            </div>
            <div>
              <dt>Collaborators</dt>
              <dd>Product, Design & QA</dd>
            </div>
          </dl>
        </div>
      </PreviewFrame>
    );
  if (kind === "goals")
    return (
      <PreviewFrame
        kind={kind}
        title="Team goals"
        description="Align your team around measurable results."
      >
        <div className="wf-screen-inset">
          <div className="wf-screen-field">
            <span>Goal owner</span>
            <div className="wf-screen-input">
              <PreviewAvatar />
              <strong>Maya Patel</strong>
              <span aria-hidden="true">⌄</span>
            </div>
          </div>
          <div className="wf-screen-field">
            <span>Objective</span>
            <div className="wf-screen-input">Improve employee onboarding</div>
          </div>
          <div className="wf-screen-field">
            <span>Progress</span>
            <div className="wf-screen-progress">
              <strong>78%</strong>
              <Status>On track</Status>
            </div>
            <Progress value={78} />
          </div>
        </div>
      </PreviewFrame>
    );
  if (kind === "progress")
    return (
      <PreviewFrame
        kind={kind}
        title="Team intelligence"
        description="Track team progress and see where support is needed."
      >
        <div className="wf-screen-inset wf-screen-list">
          {progressTeams.map((team) => (
            <div className="wf-screen-team" key={team.name}>
              <div className="wf-screen-team-title">
                <PreviewAvatar name={team.person} />
                <div>
                  <strong>{team.name}</strong>
                  <span>{team.description}</span>
                </div>
                <Status tone={team.tone}>{team.status}</Status>
              </div>
              <div className="wf-screen-team-progress">
                <Progress value={team.value} />
                <strong>{team.value}%</strong>
              </div>
            </div>
          ))}
        </div>
      </PreviewFrame>
    );
  if (kind === "graph")
    return (
      <PreviewFrame
        kind={kind}
        title="Connected work"
        description="Trace an outcome back to the work in your connected tools."
      >
        <div className="wf-screen-inset wf-screen-graph">
          {graphNodes.map((node) => (
            <div className="wf-screen-node" key={node.stage}>
              <span className="wf-screen-tool" aria-hidden="true">
                <Image src={`/icons/work-tools/${node.icon}.svg`} width={20} height={20} alt="" />
              </span>
              <div>
                <span>{node.stage}</span>
                <strong>{node.title}</strong>
              </div>
              <Status>{node.status}</Status>
            </div>
          ))}
        </div>
      </PreviewFrame>
    );
  if (kind === "ai")
    return (
      <PreviewFrame
        kind={kind}
        title="Ask Bencch AI"
        description="Ask your agent about the work across your connected tools."
      >
        <div className="wf-screen-inset wf-screen-chat">
          <div className="wf-screen-question">
            <PreviewAvatar />
            <p>What changed this week?</p>
          </div>
          <div className="wf-screen-answer">
            <strong>✦ Team brief</strong>
            <p>
              The team shipped onboarding templates, reducing setup time from{" "}
              <b>25 to 10 minutes</b> across 12 pilot teams.
            </p>
            <span>Supporting evidence</span>
            <div className="wf-screen-evidence">
              <span>
                GitHub · Implementation PR <b>↗</b>
              </span>
              <span>
                Slack · Pilot outcomes <b>↗</b>
              </span>
            </div>
          </div>
        </div>
        <div className="wf-screen-compose" aria-hidden="true">
          <span>Ask about your team…</span>
          <span>↑</span>
        </div>
      </PreviewFrame>
    );
  return (
    <PreviewFrame
      kind={kind}
      title="Company intelligence"
      description="See company goals, team progress, and shared outcomes."
    >
      <div className="wf-screen-inset">
        <div className="wf-screen-metrics">
          <div>
            <span>Teams</span>
            <strong>3</strong>
          </div>
          <div>
            <span>Objectives</span>
            <strong>11</strong>
          </div>
          <div>
            <span>Progress</span>
            <strong>73%</strong>
          </div>
        </div>
        <div className="wf-screen-company-brief">
          <strong>✦ Company brief</strong>
          <p>
            Engineering shipped onboarding templates. Sales advanced the
            pipeline. Support improved customer outcomes.
          </p>
        </div>
        <div className="wf-screen-company-footer">
          <span>Objectives needing support</span>
          <strong>4</strong>
        </div>
      </div>
    </PreviewFrame>
  );
}
