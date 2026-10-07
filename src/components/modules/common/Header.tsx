"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { destination } from "@/lib/utils";
import { Artwork } from "@/components/ui/Artwork";
import { GetStarted } from "@/components/ui/GetStarted";
import { megaMenus } from "@/data/constants";
import { WorkforceTeaser } from "@/components/modules/products/partials/workforce-visuals";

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
          if (mobileOpen) return;
          if (event.pointerType === "mouse") {
            cancelClose();
            setDropdown(item.id);
          }
        }}
        onPointerLeave={(event) => {
          if (mobileOpen) return;
          if (event.pointerType === "mouse") scheduleClose();
        }}
        onBlur={(event) => {
          if (mobileOpen) return;
          if (
            event.relatedTarget &&
            !event.currentTarget.contains(event.relatedTarget as Node)
          ) {
            setDropdown((current) => (current === item.id ? null : current));
          }
        }}
      >
        <button
          className="nav-trigger"
          id={`${item.id}-trigger`}
          aria-expanded={dropdown === item.id}
          aria-controls={`${item.id}-menu`}
          onClick={(e) => {
            e.preventDefault();
            cancelClose();
            setDropdown((current) => current === item.id ? null : item.id);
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
            setMobileOpen((current) => !current);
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
          <Link href="/pricing" onPointerEnter={() => !mobileOpen && setDropdown(null)}>
            Pricing
          </Link>
          {menu(megaMenus[2])}
          <div className="nav-actions" onPointerEnter={() => !mobileOpen && setDropdown(null)}>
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
