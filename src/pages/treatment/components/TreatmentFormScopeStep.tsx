import {
  Button,
  Input,
  MultiSelect,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@Team-Trung-Vu-Khang/eco-shared-ui";
import { Plus } from "lucide-react";
import { EnterpriseSelector } from "@/pages/cultivation-zone/cultivation-region/components/EnterpriseSelector";
import useEnterpriseStore from "@/stores/useEnterpriseStore";
import { crops, cropTypes } from "../data/treatment.data";
import type { TreatmentFormStepProps } from "../hooks/useCreateTreatmentPage";
import { useResponsibleUnitName } from "../hooks/useResponsibleUnitName";
import type { ApplicableCropConfig } from "../types/createTreatment.types";
import type { TreatmentAuthor } from "../types/treatment.types";
import { createAuthor, createCropConfig } from "../utils/treatment-form-data";
import { FormField, FormSection, RemoveButton } from "./TreatmentFormFields";

const authorFields = [
  ["name", "Họ tên"],
  ["qualification", "Chức danh, học vị"],
  ["organization", "Đơn vị công tác"],
] as const;

export function TreatmentFormScopeStep({ form, updateForm }: TreatmentFormStepProps) {
  const unitName = useResponsibleUnitName(form.responsibleUnit);
  const isEnterprise = useEnterpriseStore((state) =>
    state.enterprises.some((e) => String(e.id) === form.responsibleUnit),
  );

  const updateCrop = (id: string, changes: Partial<ApplicableCropConfig>) =>
    updateForm("applicableCropConfigs", (current) =>
      current.map((c) => (c.id === id ? { ...c, ...changes } : c)),
    );
  const updateAuthor = (id: number, changes: Partial<TreatmentAuthor>) =>
    updateForm("authors", (current) =>
      current.map((a) => (a.id === id ? { ...a, ...changes } : a)),
    );

  return (
    <>
      <FormSection
        title="Cây trồng áp dụng"
        action={
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              updateForm("applicableCropConfigs", (current) => [
                ...current,
                createCropConfig(),
              ])
            }
          >
            <Plus className="h-4 w-4" aria-hidden />
            Thêm nhóm cây
          </Button>
        }
      >
        {form.applicableCropConfigs.map((config) => (
          <div
            key={config.id}
            className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-x-3 gap-y-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]"
          >
            <FormField label="Nhóm cây trồng" required group>
              <Select
                value={config.groupName}
                onValueChange={(groupName) =>
                  updateCrop(config.id, { groupName, specificCrops: [] })
                }
              >
                <SelectTrigger aria-label="Nhóm cây trồng">
                  <SelectValue placeholder="Chọn nhóm cây" />
                </SelectTrigger>
                <SelectContent>
                  {cropTypes.map((type) => (
                    <SelectItem key={type.id} value={type.name}>
                      {type.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormField>
            <div className="max-md:order-last max-md:col-span-2">
              <FormField label="Cây trồng cụ thể" group>
                <MultiSelect
                  disabled={!config.groupName}
                  options={(crops[config.groupName as keyof typeof crops] ?? []).map(
                    (crop) => ({ label: crop, value: crop }),
                  )}
                  value={config.specificCrops}
                  onChange={(specificCrops) => updateCrop(config.id, { specificCrops })}
                  placeholder={
                    config.groupName ? "Tất cả cây trong nhóm" : "Chọn nhóm cây trước"
                  }
                />
              </FormField>
            </div>
            <RemoveButton
              label="Bỏ nhóm cây này"
              disabled={form.applicableCropConfigs.length === 1}
              onClick={() =>
                updateForm("applicableCropConfigs", (current) =>
                  current.filter((c) => c.id !== config.id),
                )
              }
            />
          </div>
        ))}
      </FormSection>

      <FormSection title="Đơn vị phụ trách">
        <FormField
          label="Đơn vị"
          required
          hint={
            unitName && !isEnterprise
              ? `Đang lưu: ${unitName}. Chọn đơn vị khác nếu muốn thay đổi.`
              : undefined
          }
          group
        >
          <EnterpriseSelector
            selectedId={form.responsibleUnit}
            onSelect={(value) => updateForm("responsibleUnit", value)}
          />
        </FormField>
      </FormSection>

      <FormSection
        title="Tác giả"
        action={
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => updateForm("authors", (current) => [...current, createAuthor()])}
          >
            <Plus className="h-4 w-4" aria-hidden />
            Thêm tác giả
          </Button>
        }
      >
        {form.authors.map((author) => (
          <div key={author.id} className="flex items-end gap-3">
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
              label={`Bỏ tác giả ${author.name}`.trim()}
              disabled={form.authors.length === 1}
              onClick={() =>
                updateForm("authors", (current) =>
                  current.filter((a) => a.id !== author.id),
                )
              }
            />
          </div>
        ))}
      </FormSection>
    </>
  );
}
