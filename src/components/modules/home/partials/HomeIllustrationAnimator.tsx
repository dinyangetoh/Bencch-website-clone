"use client";

import { useEffect } from "react";

// Keep preview motion separate from the existing section transitions.
// Each short sequence plays on entry and can be replayed by hovering its preview.
export function HomeIllustrationAnimator() {
  useEffect(() => {
    const root = document.querySelector(".home-page");
    if (!root || !("IntersectionObserver" in window) || !("animate" in Element.prototype)) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const groups = Array.from(root.querySelectorAll<HTMLElement>(
      ".hero-art, .payroll-art, .compliance-art:not(.compliance-interactive-art), .metrics-art, .home-workforce-shot, .closing-art",
    ));
    const visible = new Set<HTMLElement>();
    const running = new Map<HTMLElement, Set<Animation>>();

    function stop(group: HTMLElement) {
      running.get(group)?.forEach(animation => animation.cancel());
      running.delete(group);
    }

    function play(group: HTMLElement) {
      if (preference.matches || document.hidden || !visible.has(group) || running.get(group)?.size) return;
      const animations = new Set<Animation>();
      running.set(group, animations);
      const workforce = group.classList.contains("home-workforce-shot");
      const pieces = group.querySelectorAll<HTMLElement>(workforce ? ".wf-screen-team" : "img");

      function animate(element: HTMLElement, frames: Keyframe[], delay: number, duration: number) {
        const animation = element.animate(frames, {
          duration, delay, easing: "cubic-bezier(.22, 1, .36, 1)", fill: "backwards",
        });
        animations.add(animation);
        animation.onfinish = () => {
          animation.cancel();
          animations.delete(animation);
          if (!animations.size) running.delete(group);
        };
      }

      pieces.forEach((piece, index) => {
        animate(piece, [
          { translate: `0 ${workforce ? 12 : 22}px`, scale: ".98", opacity: .45 },
          { translate: "0 -3px", scale: "1", opacity: 1, offset: .72 },
          { translate: "0 0", scale: "1", opacity: 1 },
        ], 120 + index * 150, 1050);
        if (workforce) {
          const bar = piece.querySelector<HTMLElement>(".wi-progress > i");
          const status = piece.querySelector<HTMLElement>(".wi-status");
          if (bar) animate(bar, [
            { transform: "scaleX(0)", transformOrigin: "left" },
            { transform: "scaleX(1)", transformOrigin: "left" },
          ], 380 + index * 180, 1250);
          if (status) animate(status, [
            { scale: ".85", opacity: .4 }, { scale: "1", opacity: 1 },
          ], 650 + index * 180, 550);
        }
      });
    }

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const group = entry.target as HTMLElement;
        if (entry.isIntersecting && entry.intersectionRatio >= .2) {
          visible.add(group);
          play(group);
        } else {
          visible.delete(group);
          stop(group);
        }
      });
    }, { threshold: [0, .2] });
    const replay = (event: Event) => play(event.currentTarget as HTMLElement);
    const stopAll = () => groups.forEach(stop);
    const onVisibilityChange = () => {
      if (document.hidden) stopAll();
    };
    groups.forEach(group => {
      observer.observe(group);
      group.addEventListener("pointerenter", replay);
    });
    preference.addEventListener("change", stopAll);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      observer.disconnect();
      stopAll();
      groups.forEach(group => group.removeEventListener("pointerenter", replay));
      preference.removeEventListener("change", stopAll);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);
  return null;
}
