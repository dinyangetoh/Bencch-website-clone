"use client";

import { useEffect, useRef, useState } from "react";
import { OriginalPeopleAvatar } from "@/components/modules/common/original-people-avatar";

const employees = [
  { name: "David Kim", role: "DevOps Engineer", avatar: "david", type: "Employee of Record" },
  { name: "James Smith", role: "Systems Analyst", avatar: "james", type: "Contractor" },
  { name: "Noah Wilson", role: "Frontend Developer", avatar: "noah", type: "Contractor" },
] as const;

type ComplianceFiling = {
  label: string;
  detail: string;
  index: number;
};

const COMPLIANCE_FILINGS: ComplianceFiling[] = [
  { label: "PAYE tax", detail: "Tax filing", index: 0 },
  { label: "Pension", detail: "Pension filing", index: 1 },
];

const money = (value: number) => `₦${value.toLocaleString("en-NG")}`;

export function CompliancePreview() {
  const [step, setStep] = useState(0);
  const [amounts, setAmounts] = useState([0, 0]);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const elapsed = useRef(0);
  const preview = useRef<HTMLDivElement>(null);
  const busy = step >= 1 && step <= 3;
  const filing = step >= 1 && step <= 4;
  const playing = visible && !paused && !reduced && tabVisible;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReduced(preference.matches);
    const updateVisibility = () => setTabVisible(!document.hidden);
    updatePreference();
    updateVisibility();
    preference.addEventListener("change", updatePreference);
    document.addEventListener("visibilitychange", updateVisibility);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting && entry.intersectionRatio >= .3), { threshold: [0, .3] });
    if (preview.current) observer.observe(preview.current);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", updatePreference);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    let frame: number;
    let previous = performance.now();
    const tick = (now: number) => {
      elapsed.current = (elapsed.current + Math.min(now - previous, 100)) % 11000;
      previous = now;
      const time = elapsed.current;
      setStep(time < 4500 ? 0 : time < 5000 ? 5 : time < 5700 ? 1 : time < 6400 ? 2 : time < 7800 ? 3 : 4);
      const progress = (start: number) => Math.min(1, Math.max(0, (time - start) / 650));
      const tax = Math.round(24000 * progress(5000));
      const pension = Math.round(40000 * progress(5700));
      setAmounts(current => current[0] === tax && current[1] === pension ? current : [tax, pension]);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  function previewFiling() {
    if (step === 4) {
      elapsed.current = 0;
      setStep(0);
      setAmounts([0, 0]);
    } else if (reduced) {
      setAmounts([24000, 40000]);
      setStep(4);
    } else {
      elapsed.current = 4500;
      setStep(5);
      setPaused(false);
    }
  }

  const message = [
    "Try a tax and pension filing", "Calculating PAYE tax…", "Calculating pension…", "Preparing demo filings…", "Demo filing complete",
  ][step];

  return (
    <div ref={preview} className="compliance-preview" data-step={step} data-scrolling={playing && step === 0} data-playing={playing} aria-label="Interactive employee compliance preview">
      <div className="compliance-people-heading">
        <div><h4>People</h4><p>Manage employees, track onboarding, and keep payroll data up to date.</p></div>
        {!reduced && <button type="button" className="compliance-scroll-control" onClick={() => setPaused(!paused)} aria-label={paused ? "Resume compliance animation" : "Pause compliance animation"} aria-pressed={paused}><span aria-hidden="true">{paused ? "▶" : "Ⅱ"}</span></button>}
      </div>
      <div className="compliance-people-stage">
        <div className="compliance-people-window" inert={filing} aria-hidden={filing} tabIndex={filing ? -1 : 0} aria-label="Employee preview, scrolling pauses on focus">
          <div className="compliance-people-track">
            {[0, 1].map(copy => <div key={copy} className={copy ? "compliance-people-copy" : "compliance-people-original"} aria-hidden={copy === 1}>
              {employees.map(person => <div className="compliance-person-row" key={person.name}>
                <OriginalPeopleAvatar person={person.avatar} className="compliance-original-avatar" />
                <div><strong>{person.name}</strong><span>{person.role}</span></div>
                <span className={`compliance-person-type ${person.type === "Contractor" ? "is-contractor" : ""}`}>{person.type}</span>
              </div>)}
            </div>)}
          </div>
        </div>
        {filing && <div className="compliance-filing-panel">
          <div className="compliance-filing-heading"><strong>Tax & pension</strong><span>Example amounts</span></div>
          <div className="compliance-preview-fields" aria-busy={busy}>
            {COMPLIANCE_FILINGS.map(({ label, detail, index }) => {
              const i = index;
              const filled = step >= i + 2;
              return <div className={`compliance-preview-field ${filled ? "is-filled" : ""}`} key={label}>
                <div><strong>{label}</strong><span>{detail}</span></div>
                <div className="compliance-preview-value"><b>{money(amounts[i])}</b><span>{step === 4 ? "✓ Filed in demo" : step === 3 ? "Filing…" : filled ? "Calculated" : step === i + 1 ? "Calculating…" : "Waiting"}</span></div>
                <span className="compliance-field-progress" aria-hidden="true"><i style={{ width: `${(amounts[i] / [24000, 40000][i]) * 100}%` }} /></span>
              </div>;
            })}
          </div>
          <p className="compliance-preview-status" aria-live="off"><span className={busy ? "compliance-preview-spinner" : ""} aria-hidden="true">{busy ? "" : "✓"}</span>{message}</p>
        </div>}
      </div>
      <div className="compliance-demo-button-area">
      <button type="button" className="compliance-preview-action" disabled={busy} onClick={previewFiling}>
        {busy ? "Filing tax & pension…" : step === 4 ? "Back to people" : "File tax & pension"}<span aria-hidden="true">{step === 4 ? "↩" : "→"}</span>
      </button>
      {step === 5 && <span className="compliance-demo-cursor" aria-hidden="true"><i /></span>}
      </div>
      <small className="compliance-preview-note">Interactive demo · No actual filing is submitted</small>
    </div>
  );
}
