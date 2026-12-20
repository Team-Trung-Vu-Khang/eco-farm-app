import type { ReactNode } from "react";
import {
  budgetRangeOptions,
  inspectionParameterOptions,
  treatmentMethodOptions,
} from "../data/treatment.data";
import { useResponsibleUnitName } from "../hooks/useResponsibleUnitName";
import type { Treatment } from "../types/treatment.types";
import { getOptionLabel } from "../utils/treatment-option-label";
import { TreatmentRichText } from "./TreatmentRichText";

/** Nội dung tab "Thông tin chung"; mục chưa có dữ liệu thì không hiển thị. */
export function TreatmentOverview({ treatment }: { treatment: Treatment }) {
  const unitName = useResponsibleUnitName(treatment.responsibleUnit);
  const rows: Array<[string, ReactNode]> = [
    ["Loại cây", treatment.cropType],
    ["Giống", treatment.variety],
    ["Hạt/cây giống", treatment.seed],
    ["Giai đoạn cây", treatment.stage],
    ["Khu vực", treatment.zone],
    ["Địa hình", treatment.terrainTypes?.join(", ")],
    ["Mục tiêu", treatment.goalTags?.join(", ")],
    [
      "Biện pháp hỗ trợ",
      treatment.supportingMethodIds
        ?.map((id) => getOptionLabel(treatmentMethodOptions, id) ?? id)
        .join(", "),
    ],
    [
      "Thông số kiểm tra",
      treatment.inspectionParameters
        ?.map((id) => getOptionLabel(inspectionParameterOptions, id) ?? id)
        .join(", "),
    ],
    ["Mức ngân sách", getOptionLabel(budgetRangeOptions, treatment.budgetRange)],
    ["Hạng mục kiểm tra", treatment.qualityChecklist?.join(", ")],
    ["Đơn vị phụ trách", unitName],
    [
      "Tác giả",
      treatment.authors?.length ? (
        <ul className="space-y-2">
          {treatment.authors.map((author) => (
            <li key={author.id}>
              {author.name}
              <span className="block text-xs text-slate-600">
                {[author.qualification, author.organization].filter(Boolean).join(", ")}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        treatment.author
      ),
    ],
    ["Người duyệt", treatment.approvedBy],
    ["Phiên bản", treatment.version],
  ];

  const notes: Array<[string, string | undefined]> = [
    ["Lưu ý quan trọng", treatment.importantNotes],
    ["Hiện trạng dịch hại", treatment.soilIssue],
    ["Khảo sát hiện trạng", treatment.currentSurvey],
  ];

  return (
    <div className="space-y-8 text-sm leading-6">
      {notes
        .filter(([, value]) => value)
        .map(([title, value]) => (
          <section key={title}>
            <h3 className="text-base font-semibold text-slate-900">{title}</h3>
            <div className="mt-1 max-w-prose text-slate-700">
              <TreatmentRichText value={value} />
            </div>
          </section>
        ))}
      <dl className="divide-y divide-slate-200">
        {rows
          .filter(([, value]) => value)
          .map(([label, value]) => (
            <div
              key={label}
              className="grid gap-x-4 py-3 first:pt-0 sm:grid-cols-[11rem_1fr]"
            >
              <dt className="text-slate-600">{label}</dt>
              <dd className="font-medium text-slate-900">{value}</dd>
            </div>
          ))}
      </dl>
    </div>
  );
}
