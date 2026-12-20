import type { ReactNode } from "react";

type Row = [label: string, value: ReactNode];

/** Danh sách nhãn và giá trị ở bước xem lại. */
export function TreatmentSummaryList({ rows }: { rows: Row[] }) {
  return (
    <dl className="space-y-2.5 text-sm leading-6">
      {rows.map(([label, value]) => (
        <div key={label} className="grid gap-x-4 sm:grid-cols-[11rem_1fr]">
          <dt className="text-slate-600">{label}</dt>
          <dd className="min-w-0 whitespace-pre-line break-words text-slate-900">
            {value || <span className="text-slate-500">Chưa nhập</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}
