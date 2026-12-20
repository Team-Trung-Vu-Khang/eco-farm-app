import {
  MultiSelect,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@Team-Trung-Vu-Khang/eco-shared-ui";
import {
  inspectionParameterOptions,
  treatmentMethodOptions,
} from "../data/treatment.data";
import type { TreatmentFormStepProps } from "../hooks/useCreateTreatmentPage";
import { FormField, FormSection, RichTextField, TagInput } from "./TreatmentFormFields";

export function TreatmentFormMethodStep({ form, updateForm }: TreatmentFormStepProps) {
  return (
    <>
      <FormSection title="Biện pháp xử lý">
        <div className="grid gap-5 md:grid-cols-2!">
          <FormField label="Biện pháp chính" required group>
            <Select
              value={form.primaryMethodId ?? ""}
              onValueChange={(value) => {
                updateForm("primaryMethodId", value);
                updateForm("supportingMethodIds", (current) =>
                  current.filter((id) => id !== value),
                );
              }}
            >
              <SelectTrigger aria-label="Biện pháp chính">
                <SelectValue placeholder="Chọn biện pháp" />
              </SelectTrigger>
              <SelectContent>
                {treatmentMethodOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormField>
          <FormField label="Biện pháp hỗ trợ" group>
            <MultiSelect
              options={treatmentMethodOptions.filter(
                (option) => option.value !== form.primaryMethodId,
              )}
              value={form.supportingMethodIds}
              onChange={(value) => updateForm("supportingMethodIds", value)}
              placeholder="Chọn thêm nếu có"
            />
          </FormField>
        </div>
        <RichTextField
          label="Lưu ý quan trọng khi triển khai"
          value={form.importantNotes}
          onChange={(value) => updateForm("importantNotes", value)}
        />
      </FormSection>

      <FormSection title="Mục tiêu và đánh giá">
        <TagInput
          label="Mục tiêu"
          values={form.goalTags}
          placeholder="VD: Phục hồi rễ"
          onChange={(value) => updateForm("goalTags", value)}
        />
        <RichTextField
          label="Kết quả mong đợi"
          value={form.expectedOutcomeSummary}
          onChange={(value) => updateForm("expectedOutcomeSummary", value)}
        />
        <div className="grid gap-5 md:grid-cols-2!">
          <FormField label="Thông số cần đo" group>
            <MultiSelect
              options={[...inspectionParameterOptions]}
              value={form.inspectionParameters}
              onChange={(value) => updateForm("inspectionParameters", value)}
              placeholder="Chọn thông số"
            />
          </FormField>
          <TagInput
            label="Hạng mục kiểm tra chất lượng"
            values={form.qualityChecklist}
            placeholder="VD: Vết bệnh đã khô"
            onChange={(value) => updateForm("qualityChecklist", value)}
          />
        </div>
      </FormSection>
    </>
  );
}
