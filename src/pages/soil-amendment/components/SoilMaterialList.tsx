import { getOptionLabel } from "../../treatment/utils/treatment-option-label";
import { treatmentMaterialCategoryOptions } from "../data/soilAmendmentTreatmentData";
import type { TreatmentMaterialItem } from "../types/treatment";

export function SoilMaterialList({ items }: { items: TreatmentMaterialItem[] }) {
  return (
    <ul className="divide-y divide-slate-200 rounded-lg border border-slate-200">
      {items.map((item) => (
        <li
          key={item.id}
          className="flex flex-wrap items-baseline justify-between gap-x-4 px-3 py-2"
        >
          <span className="min-w-0">
            <span className="block font-medium text-slate-900">{item.name}</span>
            <span className="block text-xs text-slate-600">
              {[getOptionLabel(treatmentMaterialCategoryOptions, item.category), item.note]
                .filter(Boolean)
                .join(" · ")}
            </span>
          </span>
          <span className="font-medium tabular-nums text-slate-900">
            {formatDosage(item)}
          </span>
        </li>
      ))}
    </ul>
  );
}

function formatDosage({ dosageMin, dosageMax, unit }: TreatmentMaterialItem) {
  const amount = [...new Set([dosageMin, dosageMax])].filter(Boolean).join(" - ");
  return amount && `${amount} ${unit}`;
}
