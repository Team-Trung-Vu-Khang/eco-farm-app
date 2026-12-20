import {
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@Team-Trung-Vu-Khang/eco-shared-ui";
import { budgetRangeOptions, diseases, severityConfig } from "../data/treatment.data";
import type { TreatmentFormStepProps } from "../hooks/useCreateTreatmentPage";
import type { Treatment } from "../types/treatment.types";
import { TreatmentAttachmentField } from "./TreatmentAttachmentField";
import { FormField, FormSection, RichTextField, SuggestInput } from "./TreatmentFormFields";

export function TreatmentFormGeneralStep({ form, updateForm }: TreatmentFormStepProps) {
  return (
    <>
      <FormSection title="Phác đồ">
        <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_12rem]!">
          <FormField label="Tên phác đồ" required>
            <Input
              value={form.name}
              placeholder="VD: Trị bệnh thán thư trên sầu riêng"
              onChange={(e) => updateForm("name", e.target.value)}
            />
          </FormField>
          <FormField label="Mã phác đồ" required>
            <Input
              value={form.code}
              onChange={(e) => updateForm("code", e.target.value)}
            />
          </FormField>
        </div>
        <div className="grid gap-5 md:grid-cols-2!">
          <FormField label="Sâu bệnh cần xử lý" required>
            <SuggestInput
              options={diseases}
              value={form.diseaseType ?? ""}
              placeholder="Chọn gợi ý hoặc tự nhập"
              onChange={(e) => updateForm("diseaseType", e.target.value)}
            />
          </FormField>
          <FormField
            label="Mức độ bệnh"
            hint={severityConfig[form.targetSeverity]?.description}
            group
          >
            <Select
              value={form.targetSeverity}
              onValueChange={(value) =>
                updateForm("targetSeverity", value as Treatment["severity"])
              }
            >
              <SelectTrigger aria-label="Mức độ bệnh">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(severityConfig).map(([key, config]) => (
                  <SelectItem key={key} value={key}>
                    {config.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormField>
          <FormField label="Thời gian dự kiến">
            <Input
              value={form.duration}
              placeholder="VD: 14 ngày"
              onChange={(e) => updateForm("duration", e.target.value)}
            />
          </FormField>
          <FormField label="Ngân sách ước tính" group>
            <Select
              value={form.budgetRange}
              onValueChange={(value) => updateForm("budgetRange", value)}
            >
              <SelectTrigger aria-label="Ngân sách ước tính">
                <SelectValue placeholder="Chọn khoảng chi phí" />
              </SelectTrigger>
              <SelectContent>
                {budgetRangeOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormField>
        </div>
      </FormSection>

      <FormSection title="Hiện trạng và tài liệu">
        <RichTextField
          label="Mô tả hiện trạng dịch hại"
          value={form.soilIssue}
          onChange={(value) => updateForm("soilIssue", value)}
        />
        <TreatmentAttachmentField
          label="Tài liệu của phác đồ"
          items={form.attachments}
          onAdd={(items) => updateForm("attachments", (current) => [...current, ...items])}
          onRemove={(id) =>
            updateForm("attachments", (current) => current.filter((a) => a.id !== id))
          }
        />
      </FormSection>
    </>
  );
}
