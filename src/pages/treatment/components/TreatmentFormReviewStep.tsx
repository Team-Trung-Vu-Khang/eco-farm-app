import {
  budgetRangeOptions,
  inspectionParameterOptions,
  severityConfig,
  treatmentMethodOptions,
} from "../data/treatment.data";
import { useResponsibleUnitName } from "../hooks/useResponsibleUnitName";
import type { CreateTreatmentFormData } from "../types/createTreatment.types";
import { formatProcedureDays } from "../utils/format-procedure-days";
import { lexicalToText } from "../utils/lexical-to-text";
import { getOptionLabel } from "../utils/treatment-option-label";
import { FormSection } from "./TreatmentFormFields";
import { TreatmentSchedule } from "./TreatmentSchedule";
import { TreatmentSummaryList } from "./TreatmentSummaryList";

export function TreatmentFormReviewStep({ form }: { form: CreateTreatmentFormData }) {
  const unitName = useResponsibleUnitName(form.responsibleUnit);

  return (
    <>
      <FormSection
        title="Thông tin chung">
        <TreatmentSummaryList
          rows={[
            ["Tên phác đồ", form.name],
            ["Mã phác đồ", form.code],
            ["Sâu bệnh", form.diseaseType],
            ["Mức độ", severityConfig[form.targetSeverity]?.label],
            ["Thời gian", form.duration],
            ["Ngân sách", getOptionLabel(budgetRangeOptions, form.budgetRange)],
            ["Hiện trạng", lexicalToText(form.soilIssue)],
            ["Tài liệu", form.attachments.map((a) => a.name).join("\n")],
          ]}
        />
      </FormSection>
      <FormSection title="Phạm vi áp dụng">
        <TreatmentSummaryList
          rows={[
            [
              "Cây trồng",
              form.applicableCropConfigs
                .filter((c) => c.groupName)
                .map(
                  (c) =>
                    `${c.groupName}: ${c.specificCrops.join(", ") || "tất cả cây trong nhóm"}`,
                )
                .join("\n"),
            ],
            ["Đơn vị phụ trách", unitName],
            [
              "Tác giả",
              form.authors
                .map((a) =>
                  [a.name, a.qualification, a.organization].filter(Boolean).join(", "),
                )
                .filter(Boolean)
                .join("\n"),
            ],
          ]}
        />
      </FormSection>
      <FormSection title="Biện pháp">
        <TreatmentSummaryList
          rows={[
            [
              "Biện pháp chính",
              getOptionLabel(treatmentMethodOptions, form.primaryMethodId),
            ],
            [
              "Biện pháp hỗ trợ",
              form.supportingMethodIds
                .map((id) => getOptionLabel(treatmentMethodOptions, id) ?? id)
                .join(", "),
            ],
            ["Lưu ý", lexicalToText(form.importantNotes)],
            ["Mục tiêu", form.goalTags.join(", ")],
            ["Kết quả mong đợi", lexicalToText(form.expectedOutcomeSummary)],
            [
              "Thông số cần đo",
              form.inspectionParameters
                .map((id) => getOptionLabel(inspectionParameterOptions, id) ?? id)
                .join(", "),
            ],
            ["Hạng mục kiểm tra", form.qualityChecklist.join(", ")],
          ]}
        />
      </FormSection>
      <FormSection title="Quy trình">
        <TreatmentSchedule procedures={form.procedures} />
        {form.procedures.length > 0 ? (
          <TreatmentSummaryList
            rows={form.procedures.map((p) => [
              `Giai đoạn ${p.stepNumber}`,
              [
                [p.name || "Chưa đặt tên", formatProcedureDays(p)].filter(Boolean).join(" · "),
                ...(p.stageMaterials ?? [])
                  .filter((m) => m.name)
                  .map((m) => {
                    const dosage = [...new Set([m.dosageMin, m.dosageMax])]
                      .filter(Boolean)
                      .join(" - ");
                    return dosage ? `${m.name}: ${dosage} ${m.unit}` : m.name;
                  }),
              ].join("\n"),
            ])}
          />
        ) : (
          <p className="text-sm text-slate-600">Chưa có giai đoạn nào.</p>
        )}
      </FormSection>
    </>
  );
}
