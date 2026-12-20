import type { Treatment } from "../types/treatment.types";
import { TreatmentSeverityBadge } from "./TreatmentSeverityBadge";

interface TreatmentListItemProps {
  treatment: Treatment;
  isSelected?: boolean;
  onClick: () => void;
}

export function TreatmentListItem({
  treatment,
  isSelected,
  onClick,
}: TreatmentListItemProps) {
  return (
    <button
      type="button"
      aria-current={isSelected ? "true" : undefined}
      onClick={onClick}
      className={`w-full cursor-pointer rounded-lg p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-primary ${
        isSelected ? "bg-emerald-50 ring-1 ring-emerald-600" : "hover:bg-slate-50"
      }`}
    >
      <TreatmentSeverityBadge severity={treatment.severity} />
      <span className="mt-2 line-clamp-2 text-sm font-semibold leading-snug text-slate-900">
        {treatment.name}
      </span>
      <span className="mt-1.5 block text-xs text-slate-600">
        {[treatment.crop, treatment.totalDuration].filter(Boolean).join(" · ")}
      </span>
    </button>
  );
}
