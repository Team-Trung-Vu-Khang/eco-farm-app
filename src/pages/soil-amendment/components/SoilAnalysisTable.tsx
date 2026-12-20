import type { SoilAnalysis } from "../types/treatment";

const drainageLabels = { poor: "Kém", moderate: "Trung bình", good: "Tốt" };

/** Chỉ số đất hiện tại so với mục tiêu của phác đồ. */
export function SoilAnalysisTable({ analysis }: { analysis: SoilAnalysis }) {
  const rows = [
    { label: "pH", unit: "", ...analysis.pH },
    { label: "Hữu cơ", ...analysis.organicMatter },
    { label: "Đạm (N)", ...analysis.nitrogen },
    { label: "Lân (P)", ...analysis.phosphorus },
    { label: "Kali (K)", ...analysis.potassium },
    { label: "EC", ...analysis.ec },
  ];

  return (
    <section>
      <h3 className="text-base font-semibold text-slate-900">Chỉ số đất</h3>
      <p className="mt-1 text-slate-700">
        {[
          analysis.texture,
          analysis.color,
          `Thoát nước: ${drainageLabels[analysis.drainage].toLowerCase()}`,
        ]
          .filter(Boolean)
          .join(" · ")}
      </p>
      <table className="mt-3 w-full max-w-prose">
        <thead className="text-left text-xs text-slate-600">
          <tr className="border-b border-slate-200">
            <th className="py-2 font-medium">Chỉ số</th>
            <th className="py-2 text-right font-medium">Hiện tại</th>
            <th className="py-2 text-right font-medium">Mục tiêu</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 tabular-nums text-slate-900">
          {rows.map((row) => (
            <tr key={row.label}>
              <th className="py-2 text-left font-normal text-slate-600">{row.label}</th>
              <td className="py-2 text-right">
                {row.current.toLocaleString("vi-VN")} {row.unit}
              </td>
              <td className="py-2 text-right font-semibold">
                {row.target.toLocaleString("vi-VN")} {row.unit}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
