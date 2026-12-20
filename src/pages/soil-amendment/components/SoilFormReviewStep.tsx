import { TERMS } from "@/config/terminology";
import { FormSection } from "../../treatment/components/TreatmentFormFields";
import { TreatmentSchedule } from "../../treatment/components/TreatmentSchedule";
import { TreatmentSummaryList } from "../../treatment/components/TreatmentSummaryList";
import { formatProcedureDays } from "../../treatment/utils/format-procedure-days";
import { useSoilPlanLabels } from "../hooks/useSoilPlanLabels";
import type { TreatmentPlanFormData } from "../types/treatment";

export function SoilFormReviewStep({ form }: { form: TreatmentPlanFormData }) {
  const labels = useSoilPlanLabels(form);
  const procedures = form.procedures ?? [];

  return (
    <>
      <FormSection title="Thông tin nền">
        <TreatmentSummaryList
          rows={[
            ["Tên phác đồ", form.name],
            ["Mã phác đồ", form.code],
            [`${TERMS.area} áp dụng`, form.zone],
            ["Hiện trạng đất", form.soilIssue],
            ["Vấn đề của đất", labels.soilProblems],
            ["Mức độ mục tiêu", labels.severity],
            ["Cường độ", labels.intensity],
            ["Thời gian", [labels.dates, form.duration].filter(Boolean).join(" · ")],
            ["Ngân sách", labels.budget],
          ]}
        />
      </FormSection>
      <FormSection title="Phạm vi">
        <TreatmentSummaryList
          rows={[
            ["Đơn vị phụ trách", labels.unit],
            ["Ưu tiên", labels.priority],
            ["Nhóm cây trồng", labels.cropGroups],
            ["Cây trồng", labels.crops],
            ["Đối tượng áp dụng", labels.objects],
            ["Địa hình", labels.terrains],
            ["Tác giả", labels.authors],
          ]}
        />
      </FormSection>
      <FormSection title="Biện pháp">
        <TreatmentSummaryList
          rows={[
            ["Biện pháp chính", labels.primaryMethod],
            ["Biện pháp hỗ trợ", labels.supportingMethods],
            ["Khảo sát hiện trạng", form.currentSurvey],
            ["Lưu ý quan trọng", form.importantNotes],
            ["Mục tiêu", form.goalTags?.join(", ")],
            ["Kết quả mong đợi", form.expectedOutcomeSummary],
            ["Thông số kiểm tra", labels.inspections],
            ["Hạng mục kiểm tra", form.qualityChecklist?.join(", ")],
          ]}
        />
      </FormSection>
      <FormSection title="Theo ngày">
        <TreatmentSchedule procedures={procedures} />
        <TreatmentSummaryList
          rows={[
            ...procedures.map((p): [string, string] => [
              `Giai đoạn ${p.stepNumber}`,
              [
                p.name || "Chưa đặt tên",
                formatProcedureDays(p) ?? p.timing,
                p.stageMaterials?.length && `${p.stageMaterials.length} vật tư`,
              ]
                .filter(Boolean)
                .join(" · "),
            ]),
            ["Tài liệu", form.attachments?.map((a) => a.name).join("\n")],
          ]}
        />
      </FormSection>
    </>
  );
}
