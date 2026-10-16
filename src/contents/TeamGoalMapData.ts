export type GoalPerson = {
  name: string;
  avatar: "david" | "noah" | "james";
  work: string;
  source: string;
  tool: string;
};

export type Objective = {
  team: string;
  title: string;
  progress: number;
  people: GoalPerson[];
};

export const TEAM_OBJECTIVES: Objective[] = [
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
];

export const CONNECTION_PATHS = [
  "M 75 112 C 75 48 150 65 150 0",
  "M 225 112 C 225 48 150 65 150 0",
];
