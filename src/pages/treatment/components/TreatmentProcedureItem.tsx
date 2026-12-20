import { AlertTriangle } from "lucide-react";
import type { ReactNode } from "react";
import {
  materialsDatabase,
  treatmentMaterialCategoryOptions,
} from "../data/treatment.data";
import type { TreatmentProcedure } from "../types/treatment.types";
import { formatProcedureDays } from "../utils/format-procedure-days";
import { TreatmentAttachments } from "./TreatmentAttachments";
import { TreatmentRichText } from "./TreatmentRichText";

interface TreatmentProcedureItemProps {
  procedure: TreatmentProcedure;
  isLast: boolean;
  onViewMaterial: (id: string) => void;
}

function formatDosage(min: string, max: string, unit: string) {
  const amount = min && max && min !== max ? `${min} - ${max}` : min || max;
  return [amount, unit].filter(Boolean).join(" ");
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-x-4 gap-y-0.5 sm:grid-cols-[8rem_1fr]">
      <dt className="text-slate-600">{label}</dt>
      <dd className="min-w-0 text-slate-900">{children}</dd>
    </div>
  );
}

export function TreatmentProcedureItem({
  procedure,
  isLast,
  onViewMaterial,
}: TreatmentProcedureItemProps) {
  const stageMaterials = procedure.stageMaterials ?? [];
  const linkedMaterials = (procedure.materials ?? []).filter(
    (id) => materialsDatabase[id],
  );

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
          <h3 className="text-base font-semibold text-slate-900">{procedure.name}</h3>
          <span className="font-medium text-emerald-800">{(formatProcedureDays(procedure) ?? procedure.timing)}</span>
        </div>

        <div className="max-w-prose text-slate-700">
          <TreatmentRichText
            value={procedure.detailedInstructions || procedure.description}
          />
        </div>

        {procedure.warnings?.length > 0 && (
          <div className="flex gap-3 rounded-lg bg-amber-50 p-3 text-amber-950">
            <AlertTriangle className="mt-1 h-4 w-4 shrink-0 text-amber-700" aria-hidden />
            <div className="min-w-0">
              <p className="font-semibold">Lưu ý an toàn</p>
              <TreatmentRichText value={procedure.warnings} />
            </div>
          </div>
        )}

        <dl className="space-y-2">
          {procedure.technique && <Field label="Kỹ thuật">{procedure.technique}</Field>}
          {procedure.dosage && <Field label="Định lượng">{procedure.dosage}</Field>}
          {stageMaterials.length > 0 && (
            <Field label="Vật tư">
              <ul className="divide-y divide-slate-200 rounded-lg border border-slate-200">
                {stageMaterials.map((item) => (
                  <li
                    key={item.id}
                    className="flex flex-wrap items-baseline justify-between gap-x-4 px-3 py-2"
                  >
                    <span className="min-w-0">
                      <span className="block font-medium">{item.name}</span>
                      <span className="block text-xs text-slate-600">
                        {treatmentMaterialCategoryOptions.find(
                          (option) => option.value === item.category,
                        )?.label ?? item.category}
                      </span>
                    </span>
                    <span className="font-medium tabular-nums">
                      {formatDosage(item.dosageMin, item.dosageMax, item.unit)}
                    </span>
                  </li>
                ))}
              </ul>
            </Field>
          )}
          {linkedMaterials.length > 0 && (
            <Field label="Tra cứu vật tư">
              <span className="flex flex-wrap gap-x-4">
                {linkedMaterials.map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onViewMaterial(id)}
                    className="cursor-pointer text-left font-medium text-emerald-800 underline underline-offset-4 hover:text-emerald-950"
                  >
                    {materialsDatabase[id].name}
                  </button>
                ))}
              </span>
            </Field>
          )}
          {!!procedure.equipment?.length && (
            <Field label="Dụng cụ">{procedure.equipment.join(", ")}</Field>
          )}
          {procedure.expectedOutcome?.length > 0 && (
            <Field label="Kết quả cần đạt">
              <TreatmentRichText value={procedure.expectedOutcome} />
            </Field>
          )}
          {procedure.qualityCheckpoints?.length > 0 && (
            <Field label="Điểm kiểm tra">
              <TreatmentRichText value={procedure.qualityCheckpoints} />
            </Field>
          )}
          {!!procedure.tips?.length && (
            <Field label="Mẹo thực hiện">
              <TreatmentRichText value={procedure.tips} />
            </Field>
          )}
          {!!procedure.attachments?.length && (
            <Field label="Tài liệu">
              <TreatmentAttachments items={procedure.attachments} />
            </Field>
          )}
        </dl>
      </div>
    </li>
  );
}
