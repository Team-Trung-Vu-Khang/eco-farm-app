import type { ReactNode } from "react";
import { TreatmentRichText } from "../../treatment/components/TreatmentRichText";
import { useSoilPlanLabels } from "../hooks/useSoilPlanLabels";
import type { TreatmentPlan } from "../types/treatment";
import { SoilAnalysisTable } from "./SoilAnalysisTable";

/** Nội dung tab "Thông tin chung"; mục chưa có dữ liệu thì không hiển thị. */
export function SoilTreatmentOverview({ plan }: { plan: TreatmentPlan }) {
  const labels = useSoilPlanLabels(plan);
  const notes: Array<[string, string | string[] | undefined]> = [
    ["Lưu ý quan trọng", plan.importantNotes],
    ["Khảo sát hiện trạng", plan.currentSurvey],
    ["Rủi ro cần tránh", plan.riskFactors],
    ["Dấu hiệu đạt yêu cầu", plan.successIndicators],
  ];
  const rows: Array<[string, ReactNode]> = [
    ["Vấn đề đất", labels.soilProblems],
    ["Mục tiêu", (plan.goalTags ?? plan.objectives).join(", ")],
    ["Mức độ mục tiêu", labels.severity],
    ["Cường độ", labels.intensity],
    ["Ưu tiên", labels.priority],
    ["Thời gian", labels.dates],
    ["Ngân sách", labels.budget],
    ["Nhóm cây trồng", labels.cropGroups],
    ["Cây trồng", labels.crops],
    ["Đối tượng áp dụng", labels.objects],
    ["Địa hình", labels.terrains],
    ["Biện pháp hỗ trợ", labels.supportingMethods],
    ["Thông số kiểm tra", labels.inspections],
    ["Hạng mục kiểm tra", plan.qualityChecklist?.join(", ")],
    ["Tác giả", labels.authors],
  ];

  return (
    <div className="space-y-8 text-sm leading-6">
      {notes
        .filter(([, value]) => value?.length)
        .map(([title, value]) => (
          <section key={title}>
            <h3 className="text-base font-semibold text-slate-900">{title}</h3>
            <div className="mt-1 max-w-prose text-slate-700">
              <TreatmentRichText value={value} />
            </div>
          </section>
        ))}

      {plan.soilAnalysis && <SoilAnalysisTable analysis={plan.soilAnalysis} />}

      {!!plan.expectedResults?.length && (
        <section>
          <h3 className="text-base font-semibold text-slate-900">Kết quả dự kiến</h3>
          <ul className="mt-1 max-w-prose divide-y divide-slate-200">
            {plan.expectedResults.map((result) => (
              <li key={result.metric} className="py-2">
                <span className="font-medium text-slate-900">{result.metric}</span>
                <span className="block text-slate-700">
                  Từ {result.before} đến {result.after}, trong {result.timeframe}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <dl className="divide-y divide-slate-200">
        {rows
          .filter(([, value]) => value)
          .map(([label, value]) => (
            <div
              key={label}
              className="grid gap-x-4 py-3 first:pt-0 sm:grid-cols-[11rem_1fr]"
            >
              <dt className="text-slate-600">{label}</dt>
              <dd className="whitespace-pre-line font-medium text-slate-900">{value}</dd>
            </div>
          ))}
      </dl>
    </div>
  );
}
