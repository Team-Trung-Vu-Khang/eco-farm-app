import type { TreatmentProcedure } from "../types/treatment.types";

/** "Ngày 5 đến 8"; undefined khi chưa đặt đủ ngày. */
export function formatProcedureDays({
  startDay,
  endDay,
}: Pick<TreatmentProcedure, "startDay" | "endDay">) {
  if (startDay === undefined || endDay === undefined) return undefined;
  return startDay === endDay ? `Ngày ${startDay}` : `Ngày ${startDay} đến ${endDay}`;
}
