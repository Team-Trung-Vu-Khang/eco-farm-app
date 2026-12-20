import { Button, Input, MultiSelect } from "@Team-Trung-Vu-Khang/eco-shared-ui";
import { Plus } from "lucide-react";
import useCropStore from "../../../stores/useCropStore";
import useGroupCropStore from "../../../stores/useGroupCropStore";
import {
  FormField,
  FormSection,
  RemoveButton,
} from "../../treatment/components/TreatmentFormFields";
import {
  applicableObjectOptions,
  responsibleUnitOptions,
  terrainOptions,
  treatmentPlanPriorityOptions,
} from "../data/soilAmendmentTreatmentData";
import type { TreatmentAuthor } from "../types/treatment";
import type { SoilTreatmentStepProps } from "../utils/soil-treatment-form";
import { SoilFormSelect } from "./SoilFormSelect";

const authorFields = [
  ["name", "Họ tên"],
  ["qualification", "Trình độ"],
  ["organization", "Đơn vị công tác"],
] as const;

export function SoilFormScopeStep({ form, updateForm }: SoilTreatmentStepProps) {
  const groupCrops = useGroupCropStore((state) => state.groupCrops);
  const crops = useCropStore((state) => state.crops);
  const authors = form.authors ?? [];

  const updateAuthor = (id: number, changes: Partial<TreatmentAuthor>) =>
    updateForm("authors", (current) =>
      current?.map((author) => (author.id === id ? { ...author, ...changes } : author)),
    );

  return (
    <>
      <FormSection title="Phụ trách">
        <div className="grid gap-5 md:grid-cols-2!">
          <SoilFormSelect
            label="Đơn vị phụ trách"
            required
            options={responsibleUnitOptions}
            value={form.responsibleUnit}
            onChange={(value) => updateForm("responsibleUnit", value)}
            placeholder="Chọn đơn vị"
          />
          <SoilFormSelect
            label="Ưu tiên xử lý"
            options={treatmentPlanPriorityOptions}
            value={form.priority}
            onChange={(value) => updateForm("priority", value)}
          />
        </div>
      </FormSection>

      <FormSection title="Phạm vi áp dụng">
        <div className="grid gap-5 md:grid-cols-2!">
          <FormField label="Nhóm cây trồng" group>
            <MultiSelect
              options={groupCrops.map((item) => ({
                label: item.name,
                value: String(item.id),
                keywords: [item.code, item.biological],
              }))}
              value={form.cropGroupTags ?? []}
              onChange={(value) => updateForm("cropGroupTags", value)}
              placeholder="Chọn nhóm cây"
            />
          </FormField>
          <FormField label="Cây trồng" group>
            <MultiSelect
              options={crops.map((item) => ({
                label: item.name,
                value: String(item.id),
                keywords: [item.code, item.cropGroup, item.cropType],
              }))}
              value={form.applicableCrops ?? []}
              onChange={(value) => updateForm("applicableCrops", value)}
              placeholder="Chọn cây trồng"
            />
          </FormField>
          <FormField label="Đối tượng áp dụng" group>
            <MultiSelect
              options={applicableObjectOptions.map((item) => ({ ...item }))}
              value={form.applicableObjects ?? []}
              onChange={(value) => updateForm("applicableObjects", value)}
              placeholder="Chọn đối tượng"
            />
          </FormField>
          <FormField label="Địa hình" group>
            <MultiSelect
              options={terrainOptions.map((item) => ({ ...item }))}
              value={form.terrainTypes ?? []}
              onChange={(value) => updateForm("terrainTypes", value)}
              placeholder="Chọn địa hình"
            />
          </FormField>
        </div>
      </FormSection>

      <FormSection
        title="Tác giả"
        action={
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              updateForm("authors", (current) => [
                ...(current ?? []),
                { id: Date.now(), name: "", qualification: "", organization: "" },
              ])
            }
          >
            <Plus className="h-4 w-4" aria-hidden />
            Thêm tác giả
          </Button>
        }
      >
        {authors.map((author, index) => (
          <div key={author.id} className="flex items-end gap-2">
            <div className="grid min-w-0 flex-1 gap-3 md:grid-cols-3!">
              {authorFields.map(([key, label]) => (
                <FormField key={key} label={label}>
                  <Input
                    value={author[key]}
                    onChange={(e) => updateAuthor(author.id, { [key]: e.target.value })}
                  />
                </FormField>
              ))}
            </div>
            <RemoveButton
              label={`Bỏ tác giả ${index + 1}`}
              onClick={() =>
                updateForm("authors", (current) =>
                  current?.filter((item) => item.id !== author.id),
                )
              }
            />
          </div>
        ))}
      </FormSection>
    </>
  );
}
