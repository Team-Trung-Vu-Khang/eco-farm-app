import { Input } from "@Team-Trung-Vu-Khang/eco-shared-ui";
import { ChevronDown, Plus } from "lucide-react";
import { useId, useState } from "react";
import type { TreatmentProcedure } from "../types/treatment.types";
import { formatProcedureDays } from "../utils/format-procedure-days";
import { lexicalToText } from "../utils/lexical-to-text";
import { getProcedureDayError } from "../utils/treatment-form-validation";
import { TreatmentAttachmentField } from "./TreatmentAttachmentField";
import { FormField, RemoveButton, RichTextField } from "./TreatmentFormFields";
import { TreatmentMaterialField } from "./TreatmentMaterialField";

const optionalFields = [
  ["warnings", "Lưu ý an toàn"],
  ["expectedOutcome", "Kết quả cần đạt"],
  ["qualityCheckpoints", "Điểm kiểm tra"],
] as const;

const parseDay = (value: string) => (value === "" ? undefined : Number(value));

interface TreatmentProcedureEditorProps {
  procedure: TreatmentProcedure;
  open: boolean;
  onToggle: () => void;
  onUpdate: (update: (current: TreatmentProcedure) => TreatmentProcedure) => void;
  onRemove: () => void;
}

export function TreatmentProcedureEditor({
  procedure,
  open,
  onToggle,
  onUpdate,
  onRemove,
}: TreatmentProcedureEditorProps) {
  const panelId = useId();
  // Mục tùy chọn chỉ hiện khi đã có nội dung hoặc người dùng bấm thêm.
  const [shown, setShown] = useState<string[]>(() =>
    optionalFields.filter(([key]) => lexicalToText(procedure[key])).map(([key]) => key),
  );
  const set = (changes: Partial<TreatmentProcedure>) =>
    onUpdate((current) => ({ ...current, ...changes }));

  const days = formatProcedureDays(procedure) ?? "Chưa đặt ngày";
  const dayError = getProcedureDayError(procedure);
  const hiddenFields = optionalFields.filter(([key]) => !shown.includes(key));

  return (
    <li className="rounded-lg border border-slate-200">
      <div className="flex items-center gap-1 pr-2">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 rounded-lg p-3 text-left transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-primary"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-sm font-semibold text-white">
            {procedure.stepNumber}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold text-slate-900">
              {procedure.name || "Giai đoạn chưa đặt tên"}
            </span>
            <span
              className={`block text-xs ${dayError ? "text-red-700" : "text-slate-600"}`}
            >
              {dayError ?? `${days} · ${procedure.stageMaterials?.length ?? 0} vật tư`}
            </span>
          </span>
          <ChevronDown
            className={`h-4 w-4 shrink-0 text-slate-600 transition-transform motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
            aria-hidden
          />
        </button>
        <RemoveButton label={`Xóa giai đoạn ${procedure.stepNumber}`} onClick={onRemove} />
      </div>

      {open && (
        <div id={panelId} className="space-y-5 border-t border-slate-200 p-4">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-[minmax(0,1fr)_8rem_8rem]!">
            <div className="max-md:col-span-2">
              <FormField label="Tên giai đoạn">
                <Input
                  value={procedure.name}
                  placeholder="VD: Làm sạch vết bệnh"
                  onChange={(e) => set({ name: e.target.value })}
                />
              </FormField>
            </div>
            <FormField label="Từ ngày">
              <Input
                type="number"
                min={0}
                value={procedure.startDay ?? ""}
                onChange={(e) => set({ startDay: parseDay(e.target.value) })}
              />
            </FormField>
            <FormField label="Đến ngày">
              <Input
                type="number"
                min={0}
                aria-invalid={!!dayError}
                value={procedure.endDay ?? ""}
                onChange={(e) => set({ endDay: parseDay(e.target.value) })}
              />
            </FormField>
          </div>
          {dayError && (
            <p role="alert" className="text-xs text-red-700">
              {dayError}
            </p>
          )}

          <RichTextField
            label="Hướng dẫn thực hiện"
            value={procedure.detailedInstructions}
            onChange={(value) => set({ detailedInstructions: value })}
          />
          <div className="grid gap-4 md:grid-cols-2!">
            <FormField label="Kỹ thuật">
              <Input
                value={procedure.technique}
                placeholder="VD: Tưới gốc"
                onChange={(e) => set({ technique: e.target.value })}
              />
            </FormField>
            <FormField label="Định lượng chung">
              <Input
                value={procedure.dosage}
                placeholder="VD: 10 - 15 lít dung dịch/gốc"
                onChange={(e) => set({ dosage: e.target.value })}
              />
            </FormField>
          </div>
          <TreatmentMaterialField
            items={procedure.stageMaterials ?? []}
            onChange={(update) =>
              onUpdate((current) => ({
                ...current,
                stageMaterials: update(current.stageMaterials ?? []),
              }))
            }
          />

          {optionalFields
            .filter(([key]) => shown.includes(key))
            .map(([key, label]) => (
              <RichTextField
                key={key}
                label={label}
                value={procedure[key]}
                onChange={(value) => set({ [key]: value })}
              />
            ))}
          {hiddenFields.length > 0 && (
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {hiddenFields.map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setShown((current) => [...current, key])}
                  className="inline-flex cursor-pointer items-center gap-1 py-1 text-sm font-medium text-emerald-800 hover:underline"
                >
                  <Plus className="h-4 w-4" aria-hidden />
                  {label}
                </button>
              ))}
            </div>
          )}

          <TreatmentAttachmentField
            label="Tài liệu của giai đoạn"
            items={procedure.attachments ?? []}
            onAdd={(items) =>
              onUpdate((current) => ({
                ...current,
                attachments: [...(current.attachments ?? []), ...items],
              }))
            }
            onRemove={(id) =>
              onUpdate((current) => ({
                ...current,
                attachments: current.attachments?.filter((a) => a.id !== id),
              }))
            }
          />
        </div>
      )}
    </li>
  );
}
