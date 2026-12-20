import type { TreatmentProcedure } from "../types/treatment.types";

/** Lịch các giai đoạn trên cùng một trục ngày, cho thấy giai đoạn nào chạy song song. */
export function TreatmentSchedule({
  procedures,
}: {
  procedures: Array<
    Pick<TreatmentProcedure, "id" | "stepNumber" | "name" | "startDay" | "endDay">
  >;
}) {
  const rows = procedures.flatMap((p) =>
    p.startDay !== undefined && p.endDay !== undefined && p.endDay >= p.startDay
      ? [{ id: p.id, step: p.stepNumber, name: p.name, start: p.startDay, end: p.endDay }]
      : [],
  );
  if (rows.length < 2) return null;

  const first = Math.min(...rows.map((r) => r.start));
  const last = Math.max(...rows.map((r) => r.end));
  const span = last - first + 1;

  return (
    <section aria-label="Lịch thực hiện" className="rounded-lg bg-slate-50 p-4">
      <div className="flex justify-between text-xs text-slate-600">
        <h3 className="text-sm font-semibold text-slate-900">Lịch thực hiện</h3>
        <span>
          Ngày {first} đến ngày {last}
        </span>
      </div>
      <ol className="mt-3 space-y-2.5">
        {rows.map((row) => (
          <li
            key={row.id}
            className="grid items-center gap-x-4 gap-y-1 sm:grid-cols-[minmax(0,13rem)_1fr]"
          >
            <span className="truncate text-xs text-slate-700" title={row.name}>
              {row.step}. {row.name}
            </span>
            <span className="flex h-2 rounded-full bg-slate-200">
              <span
                className="min-w-2 rounded-full bg-primary"
                style={{
                  marginLeft: `${((row.start - first) / span) * 100}%`,
                  width: `${((row.end - row.start + 1) / span) * 100}%`,
                }}
              />
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
