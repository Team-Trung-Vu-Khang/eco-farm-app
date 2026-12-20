import { treatmentStatusConfig } from "../data/soilAmendmentTreatmentConfig";

interface SoilTreatmentStatsProps {
  statusCounts: Record<string, number>;
  value: string;
  onChange: (status: string) => void;
}

/** Thanh trạng thái: vừa thống kê, vừa là bộ lọc trạng thái của trang. */
export function SoilTreatmentStats({
  statusCounts,
  value,
  onChange,
}: SoilTreatmentStatsProps) {
  const options = [
    {
      key: "",
      label: "Tất cả",
      dot: "",
      count: Object.values(statusCounts).reduce((sum, n) => sum + n, 0),
    },
    ...Object.entries(treatmentStatusConfig).map(([key, { label, dot }]) => ({
      key,
      label,
      dot,
      count: statusCounts[key] ?? 0,
    })),
  ];

  return (
    <div
      role="group"
      aria-label="Lọc theo trạng thái"
      className="grid grid-cols-2 gap-1 rounded-xl border border-slate-200 bg-white p-1 md:grid-cols-5!"
    >
      {options.map((option) => {
        const active = value === option.key;
        return (
          <button
            key={option.key || "all"}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(active ? "" : option.key)}
            className={`flex cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-left text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-primary ${
              active ? "bg-emerald-50 ring-1 ring-emerald-600" : "hover:bg-slate-50"
            }`}
          >
            <span className="flex min-w-0 items-center gap-2 text-slate-900">
              {option.dot && (
                <span className={`h-2 w-2 shrink-0 rounded-full ${option.dot}`} />
              )}
              {option.label}
            </span>
            <span className="tabular-nums text-slate-700">{option.count}</span>
          </button>
        );
      })}
    </div>
  );
}
