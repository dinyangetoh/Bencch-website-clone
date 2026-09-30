import Image from "next/image";

export function PayrollFeaturePreview({ kind }: { kind: "flexible" | "global" | "smart" | "insights" }) {
  return (
    <div className={`payroll-preview payroll-preview-${kind}`} aria-label={`${kind} payroll illustrative preview`}>
      {kind === "flexible" && <>
        <div className="payroll-preview-heading"><strong>Payroll schedule</strong><span className="payroll-preview-badge">Monthly</span></div>
        <div className="payroll-preview-panel">
          <div className="payroll-preview-line"><span>Next payment</span><strong>October 30</strong></div>
          <div className="payroll-preview-line"><span>Team members</span><strong>24 contractors</strong></div>
          <div className="payroll-preview-line"><span>Payment accounts</span><strong>Multiple accounts</strong></div>
        </div>
        <div className="payroll-preview-footer"><span className="payroll-preview-check">✓</span> Your schedule. Your payroll.</div>
      </>}
      {kind === "global" && <>
        <div className="payroll-preview-heading"><strong>Global payments</strong><span className="payroll-preview-badge">Paid</span></div>
        <div className="payroll-preview-payments">
          {[
            ["contributor-maya", "Maya", "NGN", "₦1,250,000"],
            ["contributor-david", "David", "USD", "$2,400.00"],
            ["contributor-nina", "Nina", "GBP", "£1,850.00"],
          ].map(([avatar, name, currency, amount]) => <div className="payroll-preview-payment" key={name}>
            <Image src={`/avatars/${avatar}.webp`} width={36} height={36} alt="" unoptimized />
            <div><strong>{name}</strong><span>{currency} account</span></div><b>{amount}</b><span className="payroll-preview-check" aria-label="Paid">✓</span>
          </div>)}
        </div>
      </>}
      {kind === "smart" && <>
        <div className="payroll-preview-heading"><strong>Payroll controls</strong><span className="payroll-preview-badge">Configured</span></div>
        <div className="payroll-preview-panel">
          {[["Automatic payments", "Run on your payment date", true], ["Approval required", "Review before processing", true], ["Manual payouts", "Manage payments individually", false]].map(([title, detail, on]) => <div className="payroll-preview-control" key={String(title)}>
            <div><strong>{title}</strong><span>{detail}</span></div><span className={`payroll-preview-toggle ${on ? "is-on" : ""}`} aria-label={on ? "Enabled" : "Disabled"}><i /></span>
          </div>)}
        </div>
      </>}
      {kind === "insights" && <>
        <div className="payroll-preview-heading"><strong>Payroll insights</strong><span className="payroll-preview-badge">This month</span></div>
        <div className="payroll-preview-panel payroll-preview-total"><span>Total payroll</span><div><strong>$62,000</strong><span className="payroll-preview-badge">Approved</span></div><div className="payroll-preview-breakdown"><span>24 contractors</span><span>3 currencies</span></div></div>
        <div className="payroll-preview-footer"><span className="payroll-preview-check">✓</span> One clear view of your payroll costs</div>
      </>}
    </div>
  );
}
