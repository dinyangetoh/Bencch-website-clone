"use client";

import { useEffect } from "react";

type RevealKind = "up" | "right" | "left" | "scale" | "headline" | "section";

// The reference uses mass 1 / stiffness 400 springs, with damping 30, 40 or 60.
// Sampling their step response lets native Web Animations reproduce the motion
// without adding a second animation runtime to the page.
function springProgress(time: number, damping: number) {
  const frequency = 20;
  const decay = damping / 2;
  if (decay === frequency) {
    return 1 - (1 + frequency * time) * Math.exp(-frequency * time);
  }
  if (decay < frequency) {
    const damped = Math.sqrt(frequency ** 2 - decay ** 2);
    return (
      1 -
      Math.exp(-decay * time) *
        (Math.cos(damped * time) + (decay / damped) * Math.sin(damped * time))
    );
  }
  const root = Math.sqrt(decay ** 2 - frequency ** 2);
  const slow = -decay + root;
  const fast = -decay - root;
  return (
    1 -
    (fast * Math.exp(slow * time) - slow * Math.exp(fast * time)) /
      (fast - slow)
  );
}

function frame(kind: RevealKind, progress: number): Keyframe {
  const remaining = 1 - progress;
  const x =
    kind === "right" ? 50 * remaining : kind === "left" ? -50 * remaining : 0;
  const y = kind === "section" ? 28 * remaining : kind === "up" || kind === "headline" ? 50 * remaining : 0;
  const scale = kind === "scale" ? 0.4 + 0.6 * progress : 1;
  return {
    opacity: kind === "scale" ? 1 : Math.max(0, Math.min(1, progress)),
    transform: `perspective(1200px) translate3d(${x}px, ${y}px, 0) scale(${scale})`,
  };
}

function springFrames(kind: RevealKind, damping: number) {
  const frames: Keyframe[] = [];
  let previous = 0;
  let duration = 0;
  for (let index = 0; index <= 120; index++) {
    const progress = springProgress(index / 60, damping);
    frames.push(frame(kind, progress));
    duration = (index / 60) * 1000;
    if (
      index > 1 &&
      Math.abs(1 - progress) < 0.001 &&
      Math.abs(progress - previous) * 60 < 0.01
    )
      break;
    previous = progress;
  }
  frames[frames.length - 1] = frame(kind, 1);
  return { frames, duration };
}

export function ScrollAnimationObserver() {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Register whole sections so backgrounds, unmarked text, and previews enter
    // together. Existing child reveals still provide their staggered detail.
    const sections = Array.from(document.querySelectorAll<HTMLElement>("#main-content section:not([data-reveal])"));
    sections.forEach(section => { section.dataset.reveal = "section"; });
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    const announcement = document.querySelector<HTMLElement>(".announcement");
    const originalStyles = new Map(
      elements.map((element) => [element, element.getAttribute("style")]),
    );
    const running = new Map<HTMLElement, Animation>();
    let observer: IntersectionObserver | undefined;
    let marqueeObserver: IntersectionObserver | undefined;

    function restore(element: HTMLElement) {
      const original = originalStyles.get(element);
      if (original) element.setAttribute("style", original);
      else element.removeAttribute("style");
    }
    function show(element: HTMLElement, immediately = false) {
      if (element.dataset.revealed === "true") {
        if (immediately) {
          running.get(element)?.cancel();
          restore(element);
        }
        return;
      }
      element.dataset.revealed = "true";
      observer?.unobserve(element);
      if (immediately) {
        restore(element);
        return;
      }
      const kind = element.dataset.reveal as RevealKind;
      const spring = springFrames(kind, Number(element.dataset.damping ?? 60));
      const simple = kind === "headline" || kind === "section";
      const animation = element.animate(
        simple ? [frame(kind, 0), frame(kind, 1)] : spring.frames,
        {
          duration: kind === "section" ? 700 : kind === "headline" ? 300 : spring.duration,
          delay: Number(element.dataset.delay ?? 0),
          easing: kind === "section" ? "cubic-bezier(.22, 1, .36, 1)" :
            kind === "headline" ? "cubic-bezier(0.44, 0, 0.56, 1)" : "linear",
          fill: "both",
        },
      );
      element.style.willChange = "transform, opacity";
      running.set(element, animation);
      animation.onfinish = () => {
        restore(element);
        animation.cancel();
        running.delete(element);
      };
    }
    function setup() {
      observer?.disconnect();
      marqueeObserver?.disconnect();
      running.forEach((animation) => animation.cancel());
      running.clear();
      if (
        preference.matches ||
        !("IntersectionObserver" in window) ||
        !("animate" in Element.prototype)
      ) {
        elements.forEach((element) => show(element, true));
        return;
      }
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) show(entry.target as HTMLElement);
          });
        },
        // Reveal at the leading edge: tall sections can exceed the viewport,
        // especially on mobile, and must never wait for 50% visibility.
        { threshold: 0, rootMargin: "0px 0px -48px 0px" },
      );
      elements.forEach((element) => {
        restore(element);
        if (element.dataset.revealed === "true") return;
        const initial = frame(element.dataset.reveal as RevealKind, 0);
        element.style.opacity = String(initial.opacity);
        element.style.transform = String(initial.transform);
        observer?.observe(element);
      });
      if (announcement) {
        marqueeObserver = new IntersectionObserver(([entry]) => {
          announcement.dataset.motionPaused = String(!entry.isIntersecting);
        });
        marqueeObserver.observe(announcement);
      }
    }
    function revealAncestors(target: HTMLElement | null) {
      for (let element = target; element; element = element.parentElement) {
        if (element.hasAttribute("data-reveal")) show(element, true);
      }
    }
    function revealFocused(event: FocusEvent) {
      revealAncestors(event.target as HTMLElement);
    }
    function revealAnchor() {
      try {
        const id = decodeURIComponent(window.location.hash.slice(1));
        if (id) revealAncestors(document.getElementById(id));
      } catch { /* Ignore malformed fragment URLs. */ }
    }
    setup();
    revealAnchor();
    window.addEventListener("hashchange", revealAnchor);
    preference.addEventListener("change", setup);
    document.addEventListener("focusin", revealFocused);
    return () => {
      observer?.disconnect();
      marqueeObserver?.disconnect();
      running.forEach((animation) => animation.cancel());
      elements.forEach((element) => {
        restore(element);
        delete element.dataset.revealed;
      });
      sections.forEach(section => { delete section.dataset.reveal; });
      window.removeEventListener("hashchange", revealAnchor);
      if (announcement) delete announcement.dataset.motionPaused;
      preference.removeEventListener("change", setup);
      document.removeEventListener("focusin", revealFocused);
    };
  }, []);
  return null;
}
