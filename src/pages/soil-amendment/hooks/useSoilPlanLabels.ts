import useCropStore from "../../../stores/useCropStore";
import useGroupCropStore from "../../../stores/useGroupCropStore";
import { getOptionLabel } from "../../treatment/utils/treatment-option-label";
import {
  applicableObjectOptions,
  budgetRangeOptions,
  inspectionParameterOptions,
  mockTreatmentMethods,
  responsibleUnitOptions,
  soilProblemOptions,
  targetSeverityOptions,
  terrainOptions,
  treatmentPlanIntensityOptions,
  treatmentPlanPriorityOptions,
} from "../data/soilAmendmentTreatmentData";
import type { TreatmentPlanFormData } from "../types/treatment";

type Options = ReadonlyArray<{ label: string; value: string }>;

const toLabels = (options: Options, values?: string[]) =>
  (values ?? []).map((value) => getOptionLabel(options, value) ?? value).join(", ");

const formatDate = (value?: string) => value?.split("-").reverse().join("/");

/** Đổi mã lưu trong phác đồ thành chữ để hiển thị; chuỗi rỗng là chưa có dữ liệu. */
export function useSoilPlanLabels(plan: TreatmentPlanFormData) {
  const groupCrops = useGroupCropStore((state) => state.groupCrops);
  const crops = useCropStore((state) => state.crops);
  const toOptions = (items: Array<{ id: number | string; name: string }>) =>
    items.map((item) => ({ label: item.name, value: String(item.id) }));
  const methodName = (id?: number) =>
    mockTreatmentMethods.find((method) => method.id === id)?.name;

  return {
    intensity: getOptionLabel(treatmentPlanIntensityOptions, plan.intensity),
    priority: getOptionLabel(treatmentPlanPriorityOptions, plan.priority),
    severity: getOptionLabel(targetSeverityOptions, plan.targetSeverity),
    budget: getOptionLabel(budgetRangeOptions, plan.budgetRange) ?? plan.budgetRange,
    unit: getOptionLabel(responsibleUnitOptions, plan.responsibleUnit),
    soilProblems: toLabels(soilProblemOptions, plan.soilProblems),
    cropGroups: toLabels(toOptions(groupCrops), plan.cropGroupTags),
    crops: toLabels(toOptions(crops), plan.applicableCrops),
    objects: toLabels(applicableObjectOptions, plan.applicableObjects),
    terrains: toLabels(terrainOptions, plan.terrainTypes),
    inspections: toLabels(inspectionParameterOptions, plan.inspectionParameters),
    primaryMethod: methodName(plan.primaryMethodId),
    supportingMethods: (plan.supportingMethodIds ?? [])
      .filter((id) => id !== plan.primaryMethodId)
      .map(methodName)
      .filter(Boolean)
      .join(", "),
    dates: [plan.startDate, plan.endDate].map(formatDate).filter(Boolean).join(" - "),
    authors: (plan.authors ?? [])
      .map((a) => [a.name, a.qualification, a.organization].filter(Boolean).join(", "))
      .filter(Boolean)
      .join("\n"),
  };
}
