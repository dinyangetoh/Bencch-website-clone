import { destination } from "@/lib/utils";

export const BRAND_LOGOS = [
  { file: "SoaPRo0jq2nrOtJY6ja9fqRyyY.svg", alt: "Quixana" },
  { file: "U4vU4snbqYi3SE8MApOTWXkPCs.svg", alt: "Aethera" },
  { file: "ew03tJnLMVEXD4cwN2nFlymH9mE.svg", alt: "Zenithia" },
  { file: "p2zcZlHdhXHZ4tbrgKmZc9Wc.svg", alt: "Lumessa" },
];

export type FooterLink = { text: string; path: string };

export const productLinks: FooterLink[] = [
  { text: "Global Payroll", path: "product-global-payroll" },
  { text: "Employer of Record", path: "product-eor" },
  { text: "Workforce Intelligence", path: "product-workforce-intelligence" },
];

export const audienceLinks: FooterLink[] = [
  { text: "Startups & Growing Teams", path: "startups" },
  { text: "Tech Consulting", path: "consulting" },
  { text: "Talent Outsourcing Firms", path: "talent" },
];

export const FOOTER_COLUMNS = [
  {
    title: "Products",
    links: [...productLinks, { text: "Pricing", path: "pricing" }],
  },
  {
    title: "Company",
    links: [
      { text: "About", path: "about" },
      { text: "Blogs", path: "blog" },
      { text: "Contact", path: "contact-02" },
      {
        text: "Blog Details",
        path: "blog/how-to-build-an-emergency-fund-and-plan-for-the-future",
      },
    ],
  },
  { title: "Who we serve", links: audienceLinks },
];

export const countryFlags = [
  "cjQ1jZzH0hXEgRKImISyklXUw.svg",
  "w1sdQuUVfTZWzFLJ9MqDABpKPGg.svg",
  "U9xmsQCax9FQCNLq1s3fWitHh4.svg",
  "T4r5y8nAKvyUQXGgWksEI1agrw.svg",
  "NqoSDnqZu2TXzrzZCFr7KFk2o0.svg",
  "kBQfXw0CzjvAjqEHyAGCd6M9WHA.svg",
];

export type MegaLink = { title: string; href: string; description?: string };

export const megaMenus: {
  label: string;
  id: string;
  heading: string;
  links: MegaLink[];
  explore: MegaLink[];
  feature: string;
  image: string;
  href: string;
}[] = [
  {
    label: "Products",
    id: "products",
    heading: "The Bencch platform",
    links: [
      {
        title: "Global Payroll",
        href: "/product-global-payroll",
        description: "Pay your team, wherever they work.",
      },
      {
        title: "Employer of Record",
        href: "/product-eor",
        description: "Payroll and statutory compliance, together.",
      },
      {
        title: "Workforce Intelligence",
        href: "/product-workforce-intelligence",
        description: "Connect goals, contributions, and outcomes.",
      },
    ],
    explore: [
      {
        title: "Company overview",
        href: "/product-workforce-intelligence#product-tour",
      },
      {
        title: "Goals & key results",
        href: "/product-workforce-intelligence#goals",
      },
      {
        title: "Connected work graph",
        href: "/product-workforce-intelligence#work-graph",
      },
      {
        title: "People & contributions",
        href: "/product-workforce-intelligence#contributions",
      },
      { title: "Ask AI", href: "/product-workforce-intelligence#ask-ai" },
      { title: "Pricing", href: "/pricing" },
    ],
    feature: "See the work. Understand the impact.",
    image: "",
    href: "/product-workforce-intelligence",
  },
  {
    label: "Who we serve",
    id: "audience",
    heading: "Built for your team",
    links: [
      {
        title: "Startups & Growing Teams",
        href: "/startups",
        description: "Payroll that keeps up with your growth.",
      },
      {
        title: "Tech Consulting",
        href: "/consulting",
        description: "One workflow for your distributed team.",
      },
      {
        title: "Talent Outsourcing Firms",
        href: "/talent",
        description: "Support every client and deployment.",
      },
    ],
    explore: [
      { title: "Global payments", href: "/product-global-payroll" },
      { title: "Local payroll", href: "/product-eor" },
      {
        title: "Team intelligence",
        href: "/product-workforce-intelligence#product-tour",
      },
      { title: "Shared goals", href: "/product-workforce-intelligence#goals" },
      { title: "Compare plans", href: "/pricing" },
      { title: "Talk to our team", href: "/contact-02" },
    ],
    feature: "Bring every team’s progress into view.",
    image: "",
    href: "/product-workforce-intelligence",
  },
  {
    label: "Resources",
    id: "resources",
    heading: "Using Bencch",
    links: [
      { title: "Book a demo", href: "/get-started" },
      { title: "Contact our team", href: "/contact-02" },
      { title: "Resources", href: destination("contact-01") },
    ],
    explore: [
      { title: "Blog & news", href: "/blog" },
      {
        title: "Workforce Intelligence",
        href: "/product-workforce-intelligence",
      },
      { title: "About Bencch", href: destination("about") },
      { title: "Pricing", href: "/pricing" },
      { title: "Privacy policy", href: "/privacy" },
      { title: "Terms of service", href: "/terms" },
    ],
    feature: "Employee engagement strategies that actually work",
    image: "/assets/3pvVOMQX9SUw3DObIkN8l8dNg.webp",
    href: "/blog/employee-engagement-strategies-that-actually-work",
  },
];
