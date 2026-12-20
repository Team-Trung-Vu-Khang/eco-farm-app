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
import { FormField, RemoveButton } from "../../treatment/components/TreatmentFormFields";
import { treatmentMaterialCategoryOptions } from "../data/soilAmendmentTreatmentData";
import type { TreatmentMaterialItem } from "../types/treatment";

const dosageFields = [
  ["dosageMin", "Liều lượng từ", "Từ"],
  ["dosageMax", "Liều lượng đến", "Đến"],
  ["unit", "Đơn vị tính", "Đơn vị"],
] as const;

/** Vật tư của một giai đoạn; sửa trực tiếp trên từng dòng. */
export function SoilMaterialField({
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
        category: "fertilizer",
        name: "",
        dosageMin: "",
        dosageMax: "",
        unit: "kg/ha",
      },
    ]);

  return (
    <FormField label="Vật tư và liều lượng" group>
      {items.length > 0 && (
        <ul className="mb-3 divide-y divide-slate-200 rounded-lg border border-slate-200">
          {items.map((item) => (
            <li key={item.id} className="flex items-start gap-2 p-3">
              <div className="grid min-w-0 flex-1 grid-cols-6 gap-2">
                <div className="col-span-6 md:col-span-2!">
                  <Select
                    value={item.category}
                    onValueChange={(category) =>
                      update(item.id, {
                        category: category as TreatmentMaterialItem["category"],
                      })
                    }
                  >
                    <SelectTrigger aria-label="Nhóm vật tư">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {treatmentMaterialCategoryOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="col-span-6 md:col-span-4!">
                  <Input
                    aria-label="Tên vật tư"
                    placeholder="Tên vật tư, VD: Vôi dolomite"
                    value={item.name}
                    onChange={(e) => update(item.id, { name: e.target.value })}
                  />
                </div>
                {dosageFields.map(([key, label, placeholder]) => (
                  <div key={key} className="col-span-2">
                    <Input
                      aria-label={label}
                      placeholder={placeholder}
                      value={item[key]}
                      onChange={(e) => update(item.id, { [key]: e.target.value })}
                    />
                  </div>
                ))}
              </div>
              <RemoveButton
                label={`Bỏ vật tư ${item.name}`.trim()}
                onClick={() =>
                  onChange((current) => current.filter((m) => m.id !== item.id))
                }
              />
            </li>
          ))}
        </ul>
      )}
      <Button type="button" variant="outline" size="sm" onClick={addItem}>
        <Plus className="h-4 w-4" aria-hidden />
        Thêm vật tư
      </Button>
    </FormField>
  );
}
