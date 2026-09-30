"use client";
import Image from "next/image";
import { WorkforceTeaser } from "./workforce-visuals";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
const reference = "https://diverse-favorites-791671.framer.app";
export const destination = (path: string) =>
  ["about", "contact-01"].includes(path) ? `${reference}/${path}` : `/${path}`;
const assets = {
  logo: "uG0mDNeyfereFC5Wr6xjlhs7eg.svg",
  check: "MyiDDflDtjFcAfWe5CVCsnys0g.svg",
  employee: "yFzlHpajsR524y7PlIQMrYpN850.png",
  payroll: "6QtsIhAIAVoKvwfFGdNHetokxFM.png",
  people: "G8vp6plF6q5q1s9bLjyorsefMbc.png",
  startup: "9goUU5SCmJvViFQFlsoPTHlmHU.svg",
  recruiting: "DFOLh8TRefk34cGFTrMIt6NgGfQ.svg",
  consulting: "emIlChuEefnDHww31YKwC2izfRw.svg",
  amount: "jyjlrn6GoxA7Wb6M81j6MQeM78.png",
  sent: "5MLRIvXIn4HEL1Jt3fyXeiSgVc.png",
  sparkle: "BZnzPImkkguKpjAOjhd9wS5L9s.svg",
  deduction: "okLNQ3mLuOOkFwTafhXUtVbDc.png",
  taxes: "ssRQDfcSvHLkpENsS2GEM0CLxlw.png",
  pension: "DDkhJ57YoMp2D7OvCq3bvPgKDu4.png",
  total: "8mNkvkPsCUjZbGW0cr1QGzls.png",
  eor: "o5LRWZYQOs6MiWibGVnpttV6hQ.png",
  contractors: "DOutdl58L0nZFJgqn32UMgp0ZQ.png",
  headcount: "TtlAElxJBsKPQwq6p6OzAHjWx14.png",
  workforce: "OdsagmNF7bqWXsTYC1soWGNtiE.png",
  team: "0rXsrgUyLJJcTDf7VwTDpfLBU.png",
  lumessa: "p2zcZlHdhXHZ4tbrgKmZc9Wc.svg",
  brooklyn: "eufoPAVGlMndPb5sykcYMOFNMBg.png",
  novadex: "kA3gzNH3FvjqzXoerZp7GCoLF4.svg",
  martin: "fPn1gWhaKrYhJsxgG938ycJe0.png",
  previous: "pVM7DjPG5m63mqxYceDKwviS0s.svg",
  next: "CX2shO6yPsn06NCh6nU0d4flu1M.svg",
  efficiency: "oWQCTNGUHHV8rVfeVNqfxqf14tg.png",
  payments: "YeHkkYFO1804FFzpVuTM79OTqU.png",
  businesses: "ENZsfF6p6wCJE1UsU2iOxuy8jI.png",
};

export type AssetName = keyof typeof assets;
export function Artwork({
  name,
  alt = "",
  className = "",
  eager = false,
  reveal,
  delay = 0,
}: {
  name: AssetName;
  alt?: string;
  className?: string;
  eager?: boolean;
  reveal?: "up" | "scale";
  delay?: number;
}) {
  return (
    <Image
      src={name === "brooklyn" ? "/avatars/contributor-maya.webp" : name === "martin" ? "/avatars/contributor-david.webp" : `/assets/${assets[name]}`}
      alt={alt}
      width={1000}
      height={1000}
      unoptimized
      loading={eager ? "eager" : "lazy"}
      className={className}
      data-reveal={reveal}
      data-delay={delay}
      data-damping={reveal === "scale" ? 30 : undefined}
    />
  );
}
export function GetStarted({
  variant = "",
  arrow = false,
}: {
  variant?: string;
  arrow?: boolean;
}) {
  return (
    <Link className={`button ${variant}`} href={destination("get-started")}>
      Get Started
      {arrow && (
        <span className="arrow" aria-hidden="true">
          →
        </span>
      )}
    </Link>
  );
}
const productLinks = [
  ["Global Payroll", "product-global-payroll"],
  ["Employer of Record", "product-eor"],
  ["Workforce Intelligence", "product-workforce-intelligence"],
];
const audienceLinks = [
  ["Startups & Growing Teams", "startups"],
  ["Tech Consulting", "consulting"],
  ["Talent Outsourcing Firms", "talent"],
];

type MegaLink = { title: string; href: string; description?: string };
const megaMenus: {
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

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);
  const header = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  function cancelClose() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }
  function scheduleClose() {
    cancelClose();
    closeTimer.current = setTimeout(() => setDropdown(null), 160);
  }
  function closeMenus() {
    cancelClose();
    setDropdown(null);
    setMobileOpen(false);
  }
  useEffect(() => {
    function dismiss(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) {
        setDropdown(null);
        setMobileOpen(false);
      }
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        const trigger = header.current?.querySelector<HTMLButtonElement>(
          '.nav-trigger[aria-expanded="true"]',
        );
        if (closeTimer.current) clearTimeout(closeTimer.current);
        setDropdown(null);
        if (trigger) trigger.focus();
        else {
          setMobileOpen(false);
          header.current
            ?.querySelector<HTMLButtonElement>(".menu-toggle")
            ?.focus();
        }
      }
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);
  function menu(item: (typeof megaMenus)[number]) {
    return (
      <div
        className="nav-dropdown mega-dropdown"
        key={item.id}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") {
            cancelClose();
            setDropdown(item.id);
          }
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") scheduleClose();
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node))
            setDropdown((current) => (current === item.id ? null : current));
        }}
      >
        <button
          className="nav-trigger"
          id={`${item.id}-trigger`}
          aria-expanded={dropdown === item.id}
          aria-controls={`${item.id}-menu`}
          onClick={() => {
            cancelClose();
            setDropdown(dropdown === item.id ? null : item.id);
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown") {
              event.preventDefault();
              cancelClose();
              setDropdown(item.id);
              requestAnimationFrame(() =>
                header.current
                  ?.querySelector<HTMLAnchorElement>(`#${item.id}-menu a`)
                  ?.focus(),
              );
            }
          }}
        >
          {item.label}
          <span className="chevron" aria-hidden="true" />
        </button>
        <div
          className="mega-menu-wrap"
          hidden={dropdown !== item.id}
          id={`${item.id}-menu`}
          aria-labelledby={`${item.id}-trigger`}
        >
          <div className="mega-menu">
            <div className="mega-primary">
              <h2>{item.heading}</h2>
              <div>
                {item.links.map((link) => (
                  <Link href={link.href} key={link.title} onClick={closeMenus}>
                    <span>{link.title}</span>
                    {link.description && <small>{link.description}</small>}
                  </Link>
                ))}
              </div>
            </div>
            <div className="mega-explore">
              <h2>Explore</h2>
              <div>
                {item.explore.map((link) => (
                  <Link href={link.href} key={link.title} onClick={closeMenus}>
                    {link.title}
                    <span aria-hidden="true">↗</span>
                  </Link>
                ))}
              </div>
            </div>
            <Link
              href={item.href}
              className="mega-feature"
              onClick={closeMenus}
            >
              <div
                className={`mega-feature-image ${item.id === "resources" ? "mega-editorial-image" : ""}`}
              >
                {item.id === "resources" ? (
                  <Image
                    src={item.image}
                    alt=""
                    width={650}
                    height={400}
                    unoptimized
                  />
                ) : (
                  <WorkforceTeaser team={item.id === "audience"} />
                )}

                <span>
                  {item.id === "resources"
                    ? "From the blog"
                    : "Workforce Intelligence"}
                </span>
              </div>
              <div>
                <strong>{item.feature}</strong>
                <span aria-hidden="true">→</span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    );
  }
  return (
    <header className="site-header" ref={header}>
      <div className="navigation">
        <Link
          className="brand"
          href="/"
          aria-label="Bencch home"
          onClick={closeMenus}
        >
          <Artwork name="logo" alt="Bencch" eager />
        </Link>
        <button
          className={`menu-toggle ${mobileOpen ? "is-open" : ""}`}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-controls="main-navigation"
          aria-expanded={mobileOpen}
          onClick={() => {
            setMobileOpen(!mobileOpen);
            setDropdown(null);
          }}
        >
          <span />
          <span />
          <span />
        </button>
        <nav
          id="main-navigation"
          className={mobileOpen ? "nav-links is-open" : "nav-links"}
          aria-label="Main navigation"
        >
          {menu(megaMenus[0])}
          {menu(megaMenus[1])}
          <Link href="/pricing" onPointerEnter={() => setDropdown(null)}>
            Pricing
          </Link>
          <Link
            href={destination("about")}
            onPointerEnter={() => setDropdown(null)}
          >
            About
          </Link>
          {menu(megaMenus[2])}
          <div className="nav-actions" onPointerEnter={() => setDropdown(null)}>
            <Link
              className="button button-outline"
              href="https://bencch-dashboard.collectwire-dev.com/"
            >
              Log in
            </Link>
            <GetStarted />
          </div>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <div className="footer-brand" data-reveal="up">
          <Link href="/" aria-label="Bencch home">
            <Artwork name="logo" alt="Bencch" />
          </Link>
          <p>Start building your insights hub with lightweight analysis.</p>
          <div className="social-links">
            <Link href="https://www.facebook.com" aria-label="Facebook">
              <span aria-hidden="true">f</span>
            </Link>
            <Link href="https://www.twitter.com" aria-label="Twitter">
              <span aria-hidden="true">𝕏</span>
            </Link>
            <Link href="https://www.instagram.com" aria-label="Instagram">
              <span className="instagram-icon" aria-hidden="true" />
            </Link>
            <Link href="https://www.linkedin.com" aria-label="LinkedIn">
              <span aria-hidden="true">in</span>
            </Link>
          </div>
        </div>
        <div className="footer-columns">
          {[
            {
              title: "Products",
              links: [...productLinks, ["Pricing", "pricing"]],
            },
            {
              title: "Company",
              links: [
                ["About", "about"],
                ["Blogs", "blog"],
                ["Contact", "contact-02"],
                [
                  "Blog Details",
                  "blog/how-to-build-an-emergency-fund-and-plan-for-the-future",
                ],
              ],
            },
            { title: "Who we serve", links: audienceLinks },
          ].map((column, index) => (
            <div
              className="footer-column"
              key={column.title}
              data-reveal="up"
              data-delay={(index + 1) * 100}
            >
              <h3>{column.title}</h3>
              {column.links.map(([text, path]) => (
                <Link href={destination(path)} key={path}>
                  {text}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <p>© 2026 CollectWire. All rights reserved.</p>
          <div>
            <Link href={destination("terms")}>Terms of Services</Link>
            <Link href={destination("privacy")}>Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
