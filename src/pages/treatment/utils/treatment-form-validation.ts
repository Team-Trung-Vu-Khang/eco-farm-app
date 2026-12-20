import type { CreateTreatmentFormData } from "../types/createTreatment.types";
import type { TreatmentProcedure } from "../types/treatment.types";

export const treatmentFormSteps = [
  { id: "general", title: "Thông tin chung" },
  { id: "scope", title: "Phạm vi áp dụng" },
  { id: "methods", title: "Biện pháp" },
  { id: "procedures", title: "Quy trình" },
  { id: "review", title: "Xem lại" },
] as const;

export type TreatmentFormStepId = (typeof treatmentFormSteps)[number]["id"];

export function getProcedureDayError({
  startDay,
  endDay,
}: Pick<TreatmentProcedure, "startDay" | "endDay">) {
  if ((startDay !== undefined && startDay < 0) || (endDay !== undefined && endDay < 0))
    return "Số ngày không được âm";
  if (startDay !== undefined && endDay !== undefined && endDay < startDay)
    return "Ngày kết thúc phải sau hoặc trùng ngày bắt đầu";
  return undefined;
}

/** Những mục còn thiếu hoặc sai ở từng bước; mảng rỗng là bước hợp lệ. */
export function getFormIssues(
  form: CreateTreatmentFormData,
): Record<TreatmentFormStepId, string[]> {
  const missing = (checks: Array<[unknown, string]>) =>
    checks.filter(([valid]) => !valid).map(([, label]) => label);

  return {
    general: missing([
      [form.code.trim(), "Mã phác đồ"],
      [form.name.trim(), "Tên phác đồ"],
      [form.diseaseType?.trim(), "Sâu bệnh cần xử lý"],
    ]),
    scope: missing([
      [form.responsibleUnit, "Đơn vị phụ trách"],
      [
        form.applicableCropConfigs.length > 0 &&
          form.applicableCropConfigs.every((c) => c.groupName),
        "Nhóm cây trồng",
      ],
    ]),
    methods: missing([[form.primaryMethodId, "Biện pháp chính"]]),
    procedures: form.procedures
      .filter((p) => getProcedureDayError(p))
      .map((p) => `Số ngày của giai đoạn ${p.stepNumber}`),
    review: [],
  };
}
