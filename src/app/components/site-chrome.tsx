"use client";
import Image from "next/image";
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
      src={`/assets/${assets[name]}`}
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

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    function dismiss(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) {
        setDropdown(null);
        setMobileOpen(false);
      }
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setDropdown(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  return (
    <header className="site-header" ref={header}>
      <div className="navigation">
        <Link className="brand" href="/" aria-label="Bencch home">
          <Artwork name="logo" alt="Bencch" eager />
        </Link>
        <button
          className={`menu-toggle ${mobileOpen ? "is-open" : ""}`}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-controls="main-navigation"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(!mobileOpen)}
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
          {[
            ["Products", productLinks],
            ["Who we serve", audienceLinks],
          ].map(([label, links]) => (
            <div className="nav-dropdown" key={label as string}>
              <button
                className="nav-trigger"
                aria-expanded={dropdown === label}
                aria-controls={
                  label === "Products" ? "products-menu" : "audience-menu"
                }
                onClick={() =>
                  setDropdown(dropdown === label ? null : (label as string))
                }
              >
                {label as string}
                <span className="chevron" aria-hidden="true" />
              </button>
              <div
                className="dropdown-panel"
                id={label === "Products" ? "products-menu" : "audience-menu"}
                hidden={dropdown !== label}
              >
                {(links as string[][]).map(([text, path]) => (
                  <Link key={path} href={destination(path)}>
                    {text}
                    <span aria-hidden="true">↗</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <Link href={destination("pricing")}>Pricing</Link>
          <Link href={destination("about")}>About</Link>
          <Link href={destination("contact-01")}>Resources</Link>
          <div className="nav-actions">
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
