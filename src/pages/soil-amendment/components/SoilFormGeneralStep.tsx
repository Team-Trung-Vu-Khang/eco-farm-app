import { TERMS } from "@/config/terminology";
import { Input, MultiSelect, Textarea } from "@Team-Trung-Vu-Khang/eco-shared-ui";
import { FormField, FormSection } from "../../treatment/components/TreatmentFormFields";
import {
  budgetRangeOptions,
  soilProblemOptions,
  targetSeverityOptions,
  treatmentPlanIntensityOptions,
} from "../data/soilAmendmentTreatmentData";
import { getPlanDateError, type SoilTreatmentStepProps } from "../utils/soil-treatment-form";
import { SoilFormSelect } from "./SoilFormSelect";

export function SoilFormGeneralStep({ form, updateForm }: SoilTreatmentStepProps) {
  return (
    <>
      <FormSection title="Phác đồ">
        <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_14rem]!">
          <FormField label="Tên phác đồ" required>
            <Input
              value={form.name ?? ""}
              placeholder="VD: Xử lý đất bạc màu cho rau màu"
              onChange={(e) => updateForm("name", e.target.value)}
            />
          </FormField>
          <FormField label="Mã phác đồ" required>
            <Input
              value={form.code ?? ""}
              placeholder="VD: STP-2026-001"
              onChange={(e) => updateForm("code", e.target.value)}
            />
          </FormField>
        </div>
        <FormField label={`${TERMS.area} áp dụng`} required>
          <Input
            value={form.zone ?? ""}
            placeholder={`VD: Đồng Nai - ${TERMS.zoneLower} 3`}
            onChange={(e) => updateForm("zone", e.target.value)}
          />
        </FormField>
      </FormSection>

      <FormSection title="Hiện trạng và mục tiêu">
        <FormField label="Hiện trạng đất" required>
          <Textarea
            rows={3}
            value={form.soilIssue ?? ""}
            placeholder="Tình trạng đất, bệnh nền, dấu hiệu ngoài ruộng"
            onChange={(e) => updateForm("soilIssue", e.target.value)}
          />
        </FormField>
        <div className="grid gap-5 md:grid-cols-3!">
          <FormField label="Vấn đề của đất" group>
            <MultiSelect
              options={soilProblemOptions.map((item) => ({ ...item }))}
              value={form.soilProblems ?? []}
              onChange={(value) => updateForm("soilProblems", value)}
              placeholder="Chọn vấn đề"
            />
          </FormField>
          <SoilFormSelect
            label="Mức độ mục tiêu"
            options={targetSeverityOptions}
            value={form.targetSeverity}
            onChange={(value) => updateForm("targetSeverity", value)}
          />
          <SoilFormSelect
            label="Cường độ áp dụng"
            options={treatmentPlanIntensityOptions}
            value={form.intensity}
            onChange={(value) => updateForm("intensity", value)}
          />
        </div>
      </FormSection>

      <FormSection title="Thời gian và ngân sách">
        <div className="grid gap-5 sm:grid-cols-2! lg:grid-cols-4!">
          <FormField label="Ngày bắt đầu">
            <Input
              type="date"
              clearable={false}
              value={form.startDate ?? ""}
              onChange={(e) => updateForm("startDate", e.target.value)}
            />
          </FormField>
          <FormField label="Ngày kết thúc" error={getPlanDateError(form)}>
            <Input
              type="date"
              clearable={false}
              value={form.endDate ?? ""}
              onChange={(e) => updateForm("endDate", e.target.value)}
            />
          </FormField>
          <FormField label="Thời lượng">
            <Input
              value={form.duration ?? ""}
              placeholder="VD: 60 ngày"
              onChange={(e) => updateForm("duration", e.target.value)}
            />
          </FormField>
          <SoilFormSelect
            label="Ngân sách"
            options={budgetRangeOptions}
            value={form.budgetRange}
            onChange={(value) => updateForm("budgetRange", value)}
            placeholder="Chọn khoảng chi phí"
          />
        </div>
      </FormSection>
    </>
  );
}
