import type { TreatmentPlan } from "../types/treatment";

type BadgeConfig = { label: string; color: string; dot: string };

export const treatmentStatusConfig: Record<TreatmentPlan["status"], BadgeConfig> = {
  planning: {
    label: "Đang lập",
    color: "border-sky-200 bg-sky-50 text-sky-900",
    dot: "bg-sky-600",
  },
  in_progress: {
    label: "Đang thực hiện",
    color: "border-emerald-200 bg-emerald-50 text-emerald-900",
    dot: "bg-emerald-600",
  },
  completed: {
    label: "Hoàn thành",
    color: "border-slate-200 bg-slate-50 text-slate-800",
    dot: "bg-slate-500",
  },
  cancelled: {
    label: "Đã hủy",
    color: "border-red-200 bg-red-50 text-red-900",
    dot: "bg-red-600",
  },
};
