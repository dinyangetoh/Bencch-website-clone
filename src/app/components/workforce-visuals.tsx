import type { CSSProperties } from "react";
import Image from "next/image";
import { OriginalPeopleAvatar } from "./original-people-avatar";

type VisualProps = { className?: string };
function Progress({ value, tone = "green" }: { value: number; tone?: string }) {
  return (
    <span
      className={`wi-progress wi-progress-${tone}`}
      role="meter"
      aria-label="Goal progress"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <i style={{ "--progress": `${value}%` } as CSSProperties} />
    </span>
  );
}
function People({ initials = ["MP", "NK", "DK"] }: { initials?: string[] }) {
  return (
    <span className="wi-people" aria-label="Team contributors">
      {initials.map((initial, i) => (
        <span key={initial} className={`wi-avatar wi-avatar-${i}`}>
          {initial}
        </span>
      ))}
    </span>
  );
}
function Status({
  children,
  tone = "green",
}: {
  children: React.ReactNode;
  tone?: string;
}) {
  return (
    <span className={`wi-status wi-status-${tone}`}>
      <i />
      {children}
    </span>
  );
}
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
        {[
          { label: "Teams", value: "3", note: "Working toward shared goals" },
          {
            label: "Goal progress",
            value: "73%",
            note: "Across 11 team objectives",
          },
          { label: "Need support", value: "4", note: "Know where to focus" },
        ].map((item) => (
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
        {[
          {
            name: "Engineering",
            value: 70,
            goals: "8 objectives",
            initials: ["MP", "SC", "DK"],
          },
          {
            name: "Sales",
            value: 75,
            goals: "2 objectives",
            initials: ["AM", "JL"],
          },
          {
            name: "Customer Support",
            value: 96,
            goals: "1 objective",
            initials: ["EW", "MR"],
          },
        ].map((team) => (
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
export function CopilotVisual({ className = "" }: VisualProps) {
  return (
    <div
      className={`wi-visual wi-copilot ${className}`}
      aria-label="Illustrative AI conversation with supporting evidence"
    >
      <div className="wi-heading">
        <div className="wi-copilot-title">
          <span className="wi-sparkle" aria-hidden="true">
            ✦
          </span>
          <div>
            <h3>Ask about your team</h3>
            <span className="wi-kicker">Engineering · Q4 2026</span>
          </div>
        </div>
        <span className="wi-count">Demo</span>
      </div>
      <div className="wi-chat-question">
        <span>You</span>
        <p>How did Maya deliver onboarding templates?</p>
      </div>
      <div className="wi-chat-answer">
        <span className="wi-kicker">✦ Bencch AI · Sample response</span>
        <p>
          Maya built the template builder and task-assignment APIs, working with
          Product, Design, QA, and Customer Success.
        </p>
        <div className="wi-answer-highlight">
          <strong>25 min → 10 min</strong>
          <span>Onboarding setup time across 12 pilot HR teams.</span>
        </div>
        <p>A shared team outcome, with the supporting work connected below.</p>
        <div className="wi-evidence">
          <span>Supporting evidence</span>
          <div>
            <span>
              <b>N</b>Discovery notes <i>↗</i>
            </span>
            <span>
              <b>&lt;/&gt;</b>Implementation PR <i>↗</i>
            </span>
            <span>
              <b>✓</b>Pilot outcomes <i>↗</i>
            </span>
          </div>
        </div>
      </div>
      <div className="wi-chat-compose" aria-hidden="true">
        <span>Ask about goals, work, or progress…</span>
        <span>↑</span>
      </div>
    </div>
  );
}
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

/** Native UI panels styled like the homepage reference: white cards and gray insets. */
function PreviewFrame({
  title,
  description,
  kind,
  children,
}: {
  title: string;
  description: string;
  kind: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`wf-art wf-screen wf-screen-${kind}`}
      aria-label={`${title} product preview`}
    >
      <div className="wf-screen-heading">
        <h4>{title}</h4>
        <p>{description}</p>
      </div>
      {children}
    </div>
  );
}
function PreviewAvatar({
  name = "contributor-maya",
  size = "",
}: {
  name?: string;
  size?: string;
}) {
  const person = name === "contributor-david" ? "noah" : name === "contributor-nina" ? "david" : "james";
  return <OriginalPeopleAvatar person={person} className={`wf-screen-avatar ${size}`} />;
}
export function WorkforceFeatureArt({
  kind,
}: {
  kind: "goals" | "people" | "progress" | "graph" | "ai" | "brief" | "connections";
}) {
  if (kind === "connections")
    return (
      <PreviewFrame kind={kind} title="Connected tools" description="Give your agent context from the tools your team uses.">
        <div className="wf-screen-inset wf-tools-grid">
          {[
            ["slack", "Slack", "Conversations"],
            ["github", "GitHub", "Pull requests"],
            ["jira", "Jira", "Projects & issues"],
            ["notion", "Notion", "Docs & decisions"],
            ["hubspot", "HubSpot", "Customer activity"],
            ["linear", "Linear", "Tasks & milestones"],
          ].map(([id, name, detail]) => (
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
          {[
            {
              name: "Engineering",
              person: "contributor-maya",
              description: "8 objectives",
              value: 70,
              status: "On track",
              tone: "green",
            },
            {
              name: "Sales",
              person: "contributor-david",
              description: "2 objectives",
              value: 75,
              status: "Needs attention",
              tone: "amber",
            },
            {
              name: "Customer Support",
              person: "contributor-nina",
              description: "1 objective",
              value: 96,
              status: "On track",
              tone: "green",
            },
          ].map((team) => (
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
          {[
            {
              icon: "notion",
              stage: "Notion · Goal",
              title: "Improve employee onboarding",
              status: "On track",
            },
            {
              icon: "linear",
              stage: "Linear · Initiative",
              title: "Onboarding template builder",
              status: "Approved",
            },
            {
              icon: "github",
              stage: "GitHub · Implementation",
              title: "Template UI & assignment APIs",
              status: "Merged",
            },
            {
              icon: "slack",
              stage: "Slack · Outcome",
              title: "Setup time: 25 min → 10 min",
              status: "Measured",
            },
          ].map((node) => (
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
