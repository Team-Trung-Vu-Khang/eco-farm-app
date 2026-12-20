import { AlertTriangle } from "lucide-react";
import type { ReactNode } from "react";
import { TreatmentRichText } from "../../treatment/components/TreatmentRichText";
import { formatProcedureDays } from "../../treatment/utils/format-procedure-days";
import type { TreatmentProcedure } from "../types/treatment";
import { SoilMaterialList } from "./SoilMaterialList";

export function SoilProcedureItem({
  procedure,
  isLast,
}: {
  procedure: TreatmentProcedure;
  isLast: boolean;
}) {
  const days = formatProcedureDays(procedure);
  const rows: Array<[string, ReactNode]> = [
    // Mốc thời gian dạng chữ bổ sung cho số ngày, ví dụ "Sau khi xới đất".
    ["Thời điểm", days && procedure.timing],
    ["Kỹ thuật", procedure.technique],
    ["Định lượng", procedure.dosage],
    ["Vật tư", procedure.materials.join(", ")],
    [
      "Liều lượng",
      !!procedure.stageMaterials?.length && (
        <SoilMaterialList items={procedure.stageMaterials} />
      ),
    ],
    ["Dụng cụ", procedure.equipment.join(", ")],
    ["Thời tiết", procedure.weatherRequirements],
    ["Kết quả cần đạt", procedure.expectedOutcome],
    [
      "Điểm kiểm tra",
      !!procedure.qualityCheckpoints?.length && (
        <TreatmentRichText value={procedure.qualityCheckpoints} />
      ),
    ],
    [
      "Mẹo thực hiện",
      !!procedure.tips?.length && <TreatmentRichText value={procedure.tips} />,
    ],
  ];

  return (
    <li className="relative flex gap-4 pb-8 last:pb-0">
      {!isLast && (
        <span className="absolute bottom-0 left-4 top-8 w-px bg-slate-200" aria-hidden />
      )}
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-sm font-semibold text-white">
        {procedure.stepNumber}
      </span>

      <div className="min-w-0 flex-1 space-y-4 text-sm leading-6">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 pt-0.5">
          <h3 className="text-base font-semibold text-slate-900">
            {procedure.name || "Giai đoạn chưa đặt tên"}
          </h3>
          <span className="font-medium text-emerald-800">{days ?? procedure.timing}</span>
        </div>

        <div className="max-w-prose text-slate-700">
          <TreatmentRichText
            value={procedure.detailedInstructions || procedure.description}
          />
        </div>

        {!!procedure.warnings?.length && (
          <div className="flex gap-3 rounded-lg bg-amber-50 p-3 text-amber-950">
            <AlertTriangle
              className="mt-1 h-4 w-4 shrink-0 text-amber-700"
              aria-hidden
            />
            <div className="min-w-0">
              <p className="font-semibold">Lưu ý</p>
              <TreatmentRichText value={procedure.warnings} />
            </div>
          </div>
        )}

        <dl className="space-y-2">
          {rows
            .filter(([, value]) => value)
            .map(([label, value]) => (
              <div key={label} className="grid gap-x-4 gap-y-0.5 sm:grid-cols-[8rem_1fr]">
                <dt className="text-slate-600">{label}</dt>
                <dd className="min-w-0 text-slate-900">{value}</dd>
              </div>
            ))}
        </dl>
      </div>
    </li>
  );
}
