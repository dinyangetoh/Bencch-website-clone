export type FormFieldDef = {
  label: string;
  name: string;
  type: string;
  placeholder: string;
  autoComplete: string;
};

export const DEMO_FIELDS: FormFieldDef[] = [
  {
    label: "Full Name",
    name: "fullName",
    type: "text",
    placeholder: "Your full name",
    autoComplete: "name",
  },
  {
    label: "Work Email",
    name: "email",
    type: "email",
    placeholder: "you@company.com",
    autoComplete: "email",
  },
  {
    label: "Phone Number",
    name: "phone",
    type: "tel",
    placeholder: "+2349152460824",
    autoComplete: "tel",
  },
  {
    label: "Company Name",
    name: "company",
    type: "text",
    placeholder: "Acme Corp",
    autoComplete: "organization",
  },
];

export const CONTACT_FIELDS: FormFieldDef[] = [
  {
    label: "First Name",
    name: "firstName",
    type: "text",
    placeholder: "Your first name",
    autoComplete: "given-name",
  },
  {
    label: "Last Name",
    name: "lastName",
    type: "text",
    placeholder: "Your last name",
    autoComplete: "family-name",
  },
  {
    label: "Email Address",
    name: "email",
    type: "email",
    placeholder: "you@company.com",
    autoComplete: "email",
  },
  {
    label: "Subject",
    name: "subject",
    type: "text",
    placeholder: "How can we help?",
    autoComplete: "off",
  },
];

export const TEAM_COMPOSITION_OPTIONS = [
  "International Contractors",
  "Full-time Global (EOR)",
  "Local Employees only",
  "Mix of Local & Global team",
];

export const HEADCOUNT_OPTIONS = ["1–10", "11–50", "51–200", "201–500", "500+"];

export const TIMELINE_OPTIONS = [
  "Immediately (Within 2 weeks)",
  "Within 1 month",
  "Within 1–3 months",
  "Just researching/exploring",
];
