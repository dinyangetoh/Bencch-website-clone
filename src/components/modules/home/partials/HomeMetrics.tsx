import { Artwork, type AssetName } from "@/components/ui/Artwork";

export function HomeMetrics({ intelligence = false }: { intelligence?: boolean }) {
  return (
    <div
      className="metrics-art"
      aria-label={
        intelligence
          ? "Workforce headcount dashboard"
          : "Payroll totals and deductions dashboard"
      }
    >
      <div className="metric-stack">
        {(intelligence
          ? ["eor", "contractors", "headcount"]
          : ["deduction", "taxes", "pension"]
        ).map((name) => (
          <Artwork key={name} name={name as AssetName} />
        ))}
      </div>
      <Artwork
        name={intelligence ? "workforce" : "total"}
        className="metric-chart"
      />
    </div>
  );
}
