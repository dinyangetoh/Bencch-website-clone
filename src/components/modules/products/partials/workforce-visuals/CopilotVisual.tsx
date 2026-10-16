import { VisualProps } from "./WorkforceVisualPrimitives";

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
