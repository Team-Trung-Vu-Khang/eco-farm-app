import { Input, Textarea } from "@Team-Trung-Vu-Khang/eco-shared-ui";
import { ChevronDown } from "lucide-react";
import { useId } from "react";
import { FormField, RemoveButton } from "../../treatment/components/TreatmentFormFields";
import { formatProcedureDays } from "../../treatment/utils/format-procedure-days";
import { getProcedureDayError } from "../../treatment/utils/treatment-form-validation";
import type { TreatmentProcedure } from "../types/treatment";
import { SoilMaterialField } from "./SoilMaterialField";

const parseDay = (value: string) => (value === "" ? undefined : Number(value));

const lineFields = [
  ["warnings", "Lưu ý triển khai", "VD: Tránh tưới quá mạnh trong 24 giờ đầu"],
  ["qualityCheckpoints", "Điểm kiểm tra", "VD: Đất tơi đều, không còn mùi chua"],
] as const;

interface SoilProcedureEditorProps {
  procedure: TreatmentProcedure;
  open: boolean;
  onToggle: () => void;
  onUpdate: (update: (current: TreatmentProcedure) => TreatmentProcedure) => void;
  onRemove: () => void;
}

export function SoilProcedureEditor({
  procedure,
  open,
  onToggle,
  onUpdate,
  onRemove,
}: SoilProcedureEditorProps) {
  const panelId = useId();
  const set = (changes: Partial<TreatmentProcedure>) =>
    onUpdate((current) => ({ ...current, ...changes }));
  const dayError = getProcedureDayError(procedure);
  const schedule = formatProcedureDays(procedure) ?? (procedure.timing || "Chưa đặt ngày");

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
              {dayError ?? schedule}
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
                  placeholder="VD: Xử lý nền đất ban đầu"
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

          <FormField label="Hướng dẫn thực hiện">
            <Textarea
              rows={4}
              value={procedure.detailedInstructions ?? ""}
              placeholder="Các bước triển khai chính"
              onChange={(e) => set({ detailedInstructions: e.target.value })}
            />
          </FormField>

          <div className="grid gap-4 md:grid-cols-2!">
            <FormField label="Thời điểm">
              <Input
                value={procedure.timing}
                placeholder="VD: Sau khi xới đất"
                onChange={(e) => set({ timing: e.target.value })}
              />
            </FormField>
            <FormField label="Kết quả cần đạt">
              <Input
                value={procedure.expectedOutcome ?? ""}
                placeholder="VD: pH đất tăng 0,5 đến 1 độ"
                onChange={(e) => set({ expectedOutcome: e.target.value })}
              />
            </FormField>
            {lineFields.map(([key, label, placeholder]) => (
              <FormField key={key} label={label} hint="Mỗi dòng là một mục">
                <Textarea
                  rows={3}
                  value={(procedure[key] ?? []).join("\n")}
                  placeholder={placeholder}
                  onChange={(e) => set({ [key]: e.target.value.split("\n") })}
                />
              </FormField>
            ))}
          </div>

          <SoilMaterialField
            items={procedure.stageMaterials ?? []}
            onChange={(update) =>
              onUpdate((current) => ({
                ...current,
                stageMaterials: update(current.stageMaterials ?? []),
              }))
            }
          />
        </div>
      )}
    </li>
  );
}
