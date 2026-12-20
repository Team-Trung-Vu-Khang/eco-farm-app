import useEnterpriseStore from "@/stores/useEnterpriseStore";
import { responsibleUnitOptions } from "../data/treatment.data";
import { getOptionLabel } from "../utils/treatment-option-label";

/** Đơn vị phụ trách có thể là mã phòng ban cũ hoặc id doanh nghiệp. */
export function useResponsibleUnitName(unit?: string) {
  const enterprise = useEnterpriseStore((state) =>
    state.enterprises.find((item) => String(item.id) === unit),
  );
  return enterprise?.name ?? getOptionLabel(responsibleUnitOptions, unit);
}
