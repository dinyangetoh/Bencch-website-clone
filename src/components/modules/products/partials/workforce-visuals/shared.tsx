import { OriginalPeopleAvatar } from "@/components/modules/common/original-people-avatar";
import type { CSSProperties } from "react";

export type VisualProps = { className?: string };

export function Progress({ value, tone = "green" }: { value: number; tone?: string }) {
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

export function People({ initials = ["MP", "NK", "DK"] }: { initials?: string[] }) {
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

export function Status({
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

export function PreviewFrame({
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

export function PreviewAvatar({
  name = "contributor-maya",
  size = "",
}: {
  name?: string;
  size?: string;
}) {
  const person = name === "contributor-david" ? "noah" : name === "contributor-nina" ? "david" : "james";
  return <OriginalPeopleAvatar person={person as any} className={`wf-screen-avatar ${size}`} />;
}
