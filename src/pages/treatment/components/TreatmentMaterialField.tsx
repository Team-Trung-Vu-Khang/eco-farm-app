import {
  Button,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@Team-Trung-Vu-Khang/eco-shared-ui";
import { Plus } from "lucide-react";
import { MATERIAL_OPTIONS, MATERIAL_TYPES, MATERIAL_UNITS } from "../../plan/data/mocks";
import { treatmentMaterialCategoryOptions } from "../data/treatment.data";
import type { TreatmentMaterialItem } from "../types/treatment.types";
import { getOptionLabel } from "../utils/treatment-option-label";
import { FormField, RemoveButton, SuggestInput } from "./TreatmentFormFields";

const defaultCategory = MATERIAL_TYPES[0].value;

/** Bảng vật tư của một giai đoạn; sửa trực tiếp trên từng dòng. */
export function TreatmentMaterialField({
  items,
  onChange,
}: {
  items: TreatmentMaterialItem[];
  onChange: (
    update: (current: TreatmentMaterialItem[]) => TreatmentMaterialItem[],
  ) => void;
}) {
  const update = (id: number, changes: Partial<TreatmentMaterialItem>) =>
    onChange((current) =>
      current.map((item) => (item.id === id ? { ...item, ...changes } : item)),
    );

  const addItem = () =>
    onChange((current) => [
      ...current,
      {
        id: Date.now(),
        category: defaultCategory,
        name: "",
        dosageMin: "",
        dosageMax: "",
        unit: MATERIAL_UNITS[defaultCategory][0],
      },
    ]);

  return (
    <FormField label="Vật tư và liều lượng" group>
      {items.length > 0 && (
        <ul className="mb-3 divide-y divide-slate-200 rounded-lg border border-slate-200">
          {items.map((item) => {
            const presets = MATERIAL_OPTIONS[item.category] ?? [];
            // Phác đồ cũ dùng nhóm vật tư khác danh mục hiện tại; vẫn giữ được nhóm đó.
            const legacyLabel = MATERIAL_TYPES.some((t) => t.value === item.category)
              ? undefined
              : (getOptionLabel(treatmentMaterialCategoryOptions, item.category) ??
                item.category);
            return (
              <li key={item.id} className="flex items-start gap-2 p-3">
                <div className="grid min-w-0 flex-1 grid-cols-6 gap-2">
                  <div className="col-span-6 md:col-span-2!">
                    <Select
                      value={item.category}
                      onValueChange={(category) =>
                        update(item.id, {
                          category,
                          unit: MATERIAL_UNITS[category]?.[0] ?? item.unit,
                        })
                      }
                    >
                      <SelectTrigger aria-label="Nhóm vật tư">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {legacyLabel && (
                          <SelectItem value={item.category}>{legacyLabel}</SelectItem>
                        )}
                        {MATERIAL_TYPES.map((type) => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="col-span-6 md:col-span-4!">
                    <SuggestInput
                      aria-label="Tên vật tư"
                      placeholder="Tên vật tư"
                      options={presets.map((preset) => preset.label)}
                      value={item.name}
                      onChange={(e) => {
                        const name = e.target.value;
                        const preset = presets.find((p) => p.label === name);
                        update(item.id, {
                          name,
                          ...(preset ? { unit: preset.unit } : {}),
                        });
                      }}
                    />
                  </div>
                  <div className="col-span-3 md:col-span-2!">
                    <Input
                      aria-label="Liều lượng từ"
                      placeholder="Từ"
                      inputMode="decimal"
                      value={item.dosageMin}
                      onChange={(e) => update(item.id, { dosageMin: e.target.value })}
                    />
                  </div>
                  <div className="col-span-3 md:col-span-2!">
                    <Input
                      aria-label="Liều lượng đến"
                      placeholder="Đến"
                      inputMode="decimal"
                      value={item.dosageMax}
                      onChange={(e) => update(item.id, { dosageMax: e.target.value })}
                    />
                  </div>
                  <div className="col-span-6 md:col-span-2!">
                    <SuggestInput
                      aria-label="Đơn vị tính"
                      placeholder="Đơn vị"
                      options={MATERIAL_UNITS[item.category] ?? []}
                      value={item.unit}
                      onChange={(e) => update(item.id, { unit: e.target.value })}
                    />
                  </div>
                </div>
                <RemoveButton
                  label={`Bỏ vật tư ${item.name}`.trim()}
                  onClick={() =>
                    onChange((current) => current.filter((m) => m.id !== item.id))
                  }
                />
              </li>
            );
          })}
        </ul>
      )}
      <Button type="button" variant="outline" size="sm" onClick={addItem}>
        <Plus className="h-4 w-4" aria-hidden />
        Thêm vật tư
      </Button>
    </FormField>
  );
}
