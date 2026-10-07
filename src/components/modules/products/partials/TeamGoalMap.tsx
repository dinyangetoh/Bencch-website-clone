"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { OriginalPeopleAvatar } from "@/components/modules/common/original-people-avatar";

const objectives = [
  {
    team: "Payments",
    title: "Launch Lagos payments hub",
    progress: 48,
    people: [
      {
        name: "David",
        avatar: "david",
        work: "Payment routing",
        source: "github",
        tool: "GitHub",
      },
      {
        name: "Noah",
        avatar: "noah",
        work: "Settlement testing",
        source: "jira",
        tool: "Jira",
      },
    ],
  },
  {
    team: "People Ops",
    title: "Zero payroll errors in Q4",
    progress: 55,
    people: [
      {
        name: "James",
        avatar: "james",
        work: "Payroll checks",
        source: "notion",
        tool: "Notion",
      },
      {
        name: "David",
        avatar: "david",
        work: "Exception review",
        source: "slack",
        tool: "Slack",
      },
    ],
  },
  {
    team: "Product",
    title: "Ship mobile app v2",
    progress: 40,
    people: [
      {
        name: "Noah",
        avatar: "noah",
        work: "Release build",
        source: "github",
        tool: "GitHub",
      },
      {
        name: "James",
        avatar: "james",
        work: "Onboarding flow",
        source: "linear",
        tool: "Linear",
      },
    ],
  },
] as const;

export function TeamGoalMap() {
  const root = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0 },
    );
    if (root.current) observer.observe(root.current);
    const onVisibility = () => setTabVisible(!document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div
      className="team-goal-map"
      ref={root}
      data-playing={visible && !paused && tabVisible}
      aria-label="Team contributions connect to shared objectives"
    >
      <div className="team-goal-toolbar">
        <span>
          People & work <span aria-hidden="true">→</span> Team objectives
        </span>
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-label={
            paused
              ? "Play goal connections animation"
              : "Pause goal connections animation"
          }
          aria-pressed={paused}
        >
          {paused ? "Play animation" : "Pause animation"}
          <span aria-hidden="true">{paused ? "▶" : "Ⅱ"}</span>
        </button>
      </div>
      <div className="team-goal-lanes">
        {objectives.map((goal, index) => (
          <div
            className="team-goal-lane"
            key={goal.team}
            style={{ "--lane-delay": `${index * 0.6}s` } as CSSProperties}
          >
            <div className="team-objective-frame">
              <div className="team-objective-card">
                <div className="team-objective-meta">
                  <span>Team objective</span>
                  <span>{goal.team}</span>
                </div>
                <h4>{goal.title}</h4>
                <div className="team-objective-progress">
                  <span
                    role="meter"
                    aria-label={`${goal.team} objective progress`}
                    aria-valuenow={goal.progress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <i style={{ width: `${goal.progress}%` }} />
                  </span>
                  <strong>{goal.progress}%</strong>
                </div>
              </div>
            </div>
            <svg
              className="team-goal-connections"
              viewBox="0 0 300 112"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {[
                "M 75 112 C 75 48 150 65 150 0",
                "M 225 112 C 225 48 150 65 150 0",
              ].map((path) => (
                <g key={path}>
                  <path className="team-goal-line" d={path} pathLength="1" />
                  <path className="team-goal-signal" d={path} pathLength="1" />
                </g>
              ))}
            </svg>
            <div className="team-goal-contributors">
              {goal.people.map((person) => (
                <div className="team-goal-person" key={person.work}>
                  <OriginalPeopleAvatar
                    person={person.avatar}
                    className="team-goal-avatar"
                  />
                  <strong>{person.name}</strong>
                  <span className="team-goal-work">
                    <Image
                      src={`/icons/work-tools/${person.source}.svg`}
                      width={12}
                      height={12}
                      alt={person.tool}
                      unoptimized
                    />
                    {person.work}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="team-goal-caption">
        Every contribution moves a shared goal forward.
        <span>Illustrative goals and progress.</span>
      </p>
    </div>
  );
}
