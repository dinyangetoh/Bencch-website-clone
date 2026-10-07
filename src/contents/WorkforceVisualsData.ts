export const companyMetrics = [
  { label: "Teams", value: "3", note: "Working toward shared goals" },
  { label: "Goal progress", value: "73%", note: "Across 11 team objectives" },
  { label: "Need support", value: "4", note: "Know where to focus" },
];

export const companyTeams = [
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
];

export type ConnectedTool = {
  id: string;
  name: string;
  detail: string;
};

export const connectedTools: ConnectedTool[] = [
  { id: "slack", name: "Slack", detail: "Conversations" },
  { id: "github", name: "GitHub", detail: "Pull requests" },
  { id: "jira", name: "Jira", detail: "Projects & issues" },
  { id: "notion", name: "Notion", detail: "Docs & decisions" },
  { id: "hubspot", name: "HubSpot", detail: "Customer activity" },
  { id: "linear", name: "Linear", detail: "Tasks & milestones" },
];

export const progressTeams = [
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
];

export const graphNodes = [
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
];
