import type { severityConfig as SeverityConfig } from "../data/treatment.data";

interface TreatmentSeverityStatsProps {
  severityCounts: Record<string, number>;
  severityConfig: typeof SeverityConfig;
  value: string;
  onChange: (severity: string) => void;
}

/** Thanh mức độ bệnh: vừa thống kê, vừa là bộ lọc mức độ duy nhất của trang. */
export function TreatmentSeverityStats({
  severityCounts,
  severityConfig,
  value,
  onChange,
}: TreatmentSeverityStatsProps) {
  const total = Object.values(severityCounts).reduce((sum, n) => sum + n, 0);
  const options = [
    { key: "", name: "Tất cả", hint: "Mọi mức độ", dot: "", count: total },
    ...Object.entries(severityConfig).map(([key, config]) => ({
      key,
      name: config.label.replace(" - ", " "),
      hint: config.strategy,
      dot: config.dot,
      count: severityCounts[key] || 0,
    })),
  ];

  return (
    <div
      role="group"
      aria-label="Lọc theo mức độ bệnh"
      className="grid grid-cols-2 gap-1 rounded-xl border border-slate-200 bg-white p-1 sm:grid-cols-3! xl:grid-cols-6!"
    >
      {options.map((option) => {
        const active = value === option.key;
        return (
          <button
            key={option.key || "all"}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(active ? "" : option.key)}
            className={`flex cursor-pointer items-start justify-between gap-2 rounded-lg px-3 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-primary ${
              active ? "bg-emerald-50 ring-1 ring-emerald-600" : "hover:bg-slate-50"
            }`}
          >
            <span className="min-w-0">
              <span className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                {option.dot && (
                  <span className={`h-2 w-2 shrink-0 rounded-full ${option.dot}`} />
                )}
                {option.name}
              </span>
              <span className="mt-0.5 block text-xs text-slate-600">
                {option.hint}
              </span>
            </span>
            <span className="text-sm font-semibold tabular-nums text-slate-700">
              {option.count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
