import { MultiSelect, Textarea } from "@Team-Trung-Vu-Khang/eco-shared-ui";
import {
  FormField,
  FormSection,
  TagInput,
} from "../../treatment/components/TreatmentFormFields";
import {
  inspectionParameterOptions,
  mockTreatmentMethods,
} from "../data/soilAmendmentTreatmentData";
import type { SoilTreatmentStepProps } from "../utils/soil-treatment-form";
import { SoilFormSelect } from "./SoilFormSelect";

const methodOptions = mockTreatmentMethods.map((method) => ({
  label: method.name,
  value: String(method.id),
}));

const noteFields = [
  ["currentSurvey", "Khảo sát hiện trạng", "Kết quả khảo sát đầu kỳ"],
  ["importantNotes", "Lưu ý quan trọng", "Điều đội triển khai cần tránh"],
] as const;

export function SoilFormMethodStep({ form, updateForm }: SoilTreatmentStepProps) {
  const primaryId = form.primaryMethodId ? String(form.primaryMethodId) : undefined;

  return (
    <>
      <FormSection title="Biện pháp xử lý">
        <div className="grid gap-5 md:grid-cols-2!">
          <SoilFormSelect
            label="Biện pháp chính"
            required
            options={methodOptions}
            value={primaryId}
            onChange={(value) => {
              updateForm("primaryMethodId", Number(value));
              updateForm("supportingMethodIds", (current) =>
                current?.filter((id) => id !== Number(value)),
              );
            }}
            placeholder="Chọn biện pháp"
          />
          <FormField label="Biện pháp hỗ trợ" group>
            <MultiSelect
              options={methodOptions.filter((option) => option.value !== primaryId)}
              value={(form.supportingMethodIds ?? [])
                .map(String)
                .filter((id) => id !== primaryId)}
              onChange={(value) => updateForm("supportingMethodIds", value.map(Number))}
              placeholder="Chọn thêm nếu có"
            />
          </FormField>
        </div>
        <div className="grid gap-5 md:grid-cols-2!">
          {noteFields.map(([key, label, placeholder]) => (
            <FormField key={key} label={label}>
              <Textarea
                rows={3}
                value={form[key] ?? ""}
                placeholder={placeholder}
                onChange={(e) => updateForm(key, e.target.value)}
              />
            </FormField>
          ))}
        </div>
      </FormSection>

      <FormSection title="Mục tiêu và đánh giá">
        <TagInput
          label="Mục tiêu"
          values={form.goalTags ?? []}
          onChange={(value) => updateForm("goalTags", value)}
          placeholder="VD: Cân bằng pH"
        />
        <FormField label="Kết quả mong đợi">
          <Textarea
            rows={3}
            value={form.expectedOutcomeSummary ?? ""}
            placeholder="Kết quả sau khi áp dụng phác đồ"
            onChange={(e) => updateForm("expectedOutcomeSummary", e.target.value)}
          />
        </FormField>
        <div className="grid gap-5 md:grid-cols-2!">
          <FormField label="Thông số kiểm tra" group>
            <MultiSelect
              options={inspectionParameterOptions.map((item) => ({ ...item }))}
              value={form.inspectionParameters ?? []}
              onChange={(value) => updateForm("inspectionParameters", value)}
              placeholder="Chọn thông số"
            />
          </FormField>
          <TagInput
            label="Hạng mục kiểm tra chất lượng"
            values={form.qualityChecklist ?? []}
            onChange={(value) => updateForm("qualityChecklist", value)}
            placeholder="VD: Đất tơi đều"
          />
        </div>
      </FormSection>
    </>
  );
}
