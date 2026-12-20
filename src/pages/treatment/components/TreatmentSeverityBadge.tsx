import { severityConfig } from "../data/treatment.data";
import type { Treatment } from "../types/treatment.types";

export function TreatmentSeverityBadge({
  severity,
}: {
  severity: Treatment["severity"];
}) {
  const config = severityConfig[severity];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-semibold ${
        config?.color ?? "border-slate-200 bg-slate-50 text-slate-700"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${config?.dot ?? "bg-slate-400"}`} />
      {config?.label ?? severity}
    </span>
  );
}
