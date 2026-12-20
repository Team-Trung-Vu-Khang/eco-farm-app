import { TERMS } from "@/config/terminology";
import { getProcedureDayError } from "../../treatment/utils/treatment-form-validation";
import type { TreatmentPlanFormData, TreatmentProcedure } from "../types/treatment";

export type UpdateSoilTreatmentForm = <K extends keyof TreatmentPlanFormData>(
  key: K,
  value:
    | TreatmentPlanFormData[K]
    | ((current: TreatmentPlanFormData[K]) => TreatmentPlanFormData[K]),
) => void;

export interface SoilTreatmentStepProps {
  form: TreatmentPlanFormData;
  updateForm: UpdateSoilTreatmentForm;
}

export const soilTreatmentFormSteps = [
  { id: "general", title: "Thông tin nền" },
  { id: "scope", title: "Phạm vi" },
  { id: "methods", title: "Biện pháp" },
  { id: "procedures", title: "Theo ngày" },
  { id: "review", title: "Xác nhận" },
] as const;

export type SoilTreatmentStepId = (typeof soilTreatmentFormSteps)[number]["id"];

export function createSoilProcedure(stepNumber: number): TreatmentProcedure {
  return {
    id: Date.now(),
    stepNumber,
    name: "",
    description: "",
    detailedInstructions: "",
    dosage: "",
    timing: "",
    technique: "",
    materials: [],
    equipment: [],
    stageMaterials: [],
    estimatedDays: 0,
    warnings: [],
    tips: [],
    expectedOutcome: "",
    qualityCheckpoints: [],
  };
}

export function getPlanDateError({ startDate, endDate }: TreatmentPlanFormData) {
  return startDate && endDate && endDate < startDate
    ? "Ngày kết thúc phải sau hoặc trùng ngày bắt đầu"
    : undefined;
}

/** Những mục còn thiếu hoặc sai ở từng bước; mảng rỗng là bước hợp lệ. */
export function getSoilFormIssues(
  form: TreatmentPlanFormData,
): Record<SoilTreatmentStepId, string[]> {
  const missing = (checks: Array<[unknown, string]>) =>
    checks.filter(([valid]) => !valid).map(([, label]) => label);

  return {
    general: missing([
      [form.code?.trim(), "Mã phác đồ"],
      [form.name?.trim(), "Tên phác đồ"],
      [form.zone?.trim(), `${TERMS.area} áp dụng`],
      [form.soilIssue?.trim(), "Hiện trạng đất"],
      [!getPlanDateError(form), "Ngày kết thúc"],
    ]),
    scope: missing([[form.responsibleUnit, "Đơn vị phụ trách"]]),
    methods: missing([[form.primaryMethodId, "Biện pháp chính"]]),
    procedures: (form.procedures ?? [])
      .filter((p) => getProcedureDayError(p))
      .map((p) => `Số ngày của giai đoạn ${p.stepNumber}`),
    review: [],
  };
}

const cleanLines = (lines?: string[]) =>
  (lines ?? []).map((line) => line.trim()).filter(Boolean);

/** Bỏ dòng trống, vật tư và tác giả chưa nhập tên trước khi lưu. */
export function cleanTreatmentPlanForm(
  form: TreatmentPlanFormData,
): TreatmentPlanFormData {
  return {
    ...form,
    authors: form.authors?.filter((author) => author.name.trim()),
    procedures: form.procedures?.map((procedure) => ({
      ...procedure,
      warnings: cleanLines(procedure.warnings),
      qualityCheckpoints: cleanLines(procedure.qualityCheckpoints),
      stageMaterials: procedure.stageMaterials?.filter((item) => item.name.trim()),
    })),
  };
}
