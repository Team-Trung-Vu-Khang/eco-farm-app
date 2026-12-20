import { convertHtmlToLexical } from "@Team-Trung-Vu-Khang/eco-shared-ui";
import { isContaintHtmlTag, safeConvertLexicalToHtml } from "@/utils/commons";
import { budgetRangeOptions, crops } from "../data/treatment.data";
import type {
  ApplicableCropConfig,
  CreateTreatmentFormData,
} from "../types/createTreatment.types";
import type {
  Treatment,
  TreatmentAuthor,
  TreatmentProcedure,
} from "../types/treatment.types";
import { getOptionLabel } from "./treatment-option-label";

const UNKNOWN_CROP = "Đa dạng";

export const createAuthor = (): TreatmentAuthor => ({
  id: Date.now(),
  name: "",
  qualification: "",
  organization: "",
});

export const createCropConfig = (
  groupName = "",
  specificCrops: string[] = [],
): ApplicableCropConfig => ({
  id: Math.random().toString(36).slice(2, 11),
  groupName,
  specificCrops,
});

export const createProcedure = (stepNumber: number): TreatmentProcedure => ({
  id: Date.now(),
  stepNumber,
  name: "",
  description: "",
  detailedInstructions: "",
  dosage: "",
  timing: "",
  technique: "",
  materials: [],
  equipment: [],
  stageMaterials: [],
  estimatedDays: 0,
  warnings: "",
  tips: [],
  expectedOutcome: "",
  qualityCheckpoints: "",
  attachments: [],
});

export const createEmptyForm = (): CreateTreatmentFormData => ({
  id: `PD-${Date.now()}`,
  code: `PT-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 1000)).padStart(3, "0")}`,
  name: "",
  zone: "",
  intensity: "medium",
  soilProblems: [],
  targetSeverity: "M0",
  soilIssue: "",
  startDate: "",
  endDate: "",
  duration: "",
  budgetRange: "",
  responsibleUnit: "",
  priority: "medium",
  cropGroupTags: [],
  applicableObjects: [],
  applicableCrops: [],
  applicableCropConfigs: [createCropConfig()],
  terrainTypes: [],
  authors: [createAuthor()],
  primaryMethodId: undefined,
  supportingMethodIds: [],
  goalTags: [],
  currentSurvey: "",
  importantNotes: "",
  expectedOutcomeSummary: "",
  procedures: [],
  attachments: [],
  inspectionParameters: [],
  qualityChecklist: [],
});

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Nội dung đã lưu (chữ thường, HTML hoặc danh sách) -> giá trị cho trình soạn thảo. */
async function toEditorValue(value?: string | string[]) {
  if (!value?.length) return "";
  const content = Array.isArray(value)
    ? value.length === 1
      ? value[0]
      : `<ul>${value.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`
    : value;
  return isContaintHtmlTag(content) ? convertHtmlToLexical(content) : content;
}

/** Trình soạn thảo để trống vẫn sinh ra thẻ rỗng; lưu thành chuỗi rỗng. */
async function toStoredHtml(value: unknown) {
  const html = await safeConvertLexicalToHtml(value);
  const hasMedia = /<(img|video|iframe|table|hr)\b/i.test(html);
  const text = html.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").trim();
  return text || hasMedia ? html : "";
}

function getCropConfigs(treatment: Treatment): ApplicableCropConfig[] {
  if (treatment.applicableCropConfigs?.length) {
    return treatment.applicableCropConfigs;
  }
  // Phác đồ cũ chỉ có cropType/crop: suy ra cấu hình để không mất khi lưu lại.
  const group = Object.entries(crops).find(([, names]) =>
    names.includes(treatment.crop),
  )?.[0];
  return [
    createCropConfig(group ?? treatment.cropType, group ? [treatment.crop] : []),
  ];
}

export async function treatmentToForm(
  treatment: Treatment,
): Promise<CreateTreatmentFormData> {
  const [soilIssue, importantNotes, expectedOutcomeSummary] = await Promise.all([
    toEditorValue(treatment.soilIssue),
    toEditorValue(treatment.importantNotes),
    toEditorValue(treatment.expectedOutcomeSummary),
  ]);
  const procedures = await Promise.all(
    (treatment.procedures ?? []).map(async (procedure) => ({
      ...procedure,
      detailedInstructions: await toEditorValue(
        procedure.detailedInstructions || procedure.description,
      ),
      expectedOutcome: await toEditorValue(procedure.expectedOutcome),
      warnings: await toEditorValue(procedure.warnings),
      qualityCheckpoints: await toEditorValue(procedure.qualityCheckpoints),
    })),
  );

  return {
    ...createEmptyForm(),
    id: String(treatment.id),
    code: treatment.code,
    name: treatment.name,
    diseaseType: treatment.disease,
    targetSeverity: treatment.severity,
    zone: treatment.zone ?? "",
    soilProblems: treatment.soilProblems ?? [],
    soilIssue,
    startDate: treatment.startDate ?? "",
    endDate: treatment.endDate ?? "",
    duration: treatment.duration || treatment.totalDuration || "",
    budgetRange: treatment.budgetRange ?? "",
    responsibleUnit: treatment.responsibleUnit ?? "",
    priority: treatment.priority ?? "medium",
    cropGroupTags: treatment.cropGroupTags ?? [],
    applicableObjects: treatment.applicableObjects ?? [],
    applicableCrops: treatment.applicableCrops ?? [],
    applicableCropConfigs: getCropConfigs(treatment),
    terrainTypes: treatment.terrainTypes ?? [],
    authors: treatment.authors?.length ? treatment.authors : [createAuthor()],
    primaryMethodId: treatment.primaryMethodId,
    supportingMethodIds: treatment.supportingMethodIds ?? [],
    goalTags: treatment.goalTags ?? [],
    currentSurvey: treatment.currentSurvey ?? "",
    importantNotes,
    expectedOutcomeSummary,
    procedures,
    attachments: treatment.attachments ?? [],
    inspectionParameters: treatment.inspectionParameters ?? [],
    qualityChecklist: treatment.qualityChecklist ?? [],
  };
}

/** Phần dữ liệu dùng chung cho cả tạo mới và cập nhật. */
export async function formToTreatment(form: CreateTreatmentFormData) {
  const [soilIssue, importantNotes, expectedOutcomeSummary] = await Promise.all([
    toStoredHtml(form.soilIssue),
    toStoredHtml(form.importantNotes),
    toStoredHtml(form.expectedOutcomeSummary),
  ]);
  const procedures = await Promise.all(
    form.procedures.map(async (procedure) => ({
      ...procedure,
      detailedInstructions: await toStoredHtml(procedure.detailedInstructions),
      expectedOutcome: await toStoredHtml(procedure.expectedOutcome),
      warnings: await toStoredHtml(procedure.warnings),
      qualityCheckpoints: await toStoredHtml(procedure.qualityCheckpoints),
    })),
  );
  const cropGroups = [
    ...new Set(form.applicableCropConfigs.map((c) => c.groupName).filter(Boolean)),
  ];
  const specificCrops = [
    ...new Set(form.applicableCropConfigs.flatMap((c) => c.specificCrops)),
  ];

  return {
    code: form.code.trim(),
    name: form.name.trim(),
    cropType: cropGroups[0] ?? "",
    crop: specificCrops[0] ?? UNKNOWN_CROP,
    disease: form.diseaseType ?? "",
    severity: form.targetSeverity,
    targetSeverity: form.targetSeverity,
    authors: form.authors.filter(
      (a) => a.name.trim() || a.qualification.trim() || a.organization.trim(),
    ),
    attachments: form.attachments,
    procedures,
    zone: form.zone,
    soilIssue,
    soilProblems: form.soilProblems,
    startDate: form.startDate,
    endDate: form.endDate,
    duration: form.duration,
    totalDuration: form.duration,
    budgetRange: form.budgetRange,
    responsibleUnit: form.responsibleUnit,
    priority: form.priority,
    cropGroupTags: cropGroups,
    applicableObjects: form.applicableObjects,
    applicableCrops: specificCrops,
    applicableCropConfigs: form.applicableCropConfigs,
    terrainTypes: form.terrainTypes,
    primaryMethodId: form.primaryMethodId,
    supportingMethodIds: form.supportingMethodIds,
    goalTags: form.goalTags,
    currentSurvey: form.currentSurvey,
    importantNotes,
    expectedOutcomeSummary,
    inspectionParameters: form.inspectionParameters,
    qualityChecklist: form.qualityChecklist,
    // Cấu trúc cũ, giữ lại cho các màn hình còn đọc `steps`.
    steps: procedures.map((p) => ({
      id: p.id,
      step: p.stepNumber,
      name: p.name,
      description: p.description || p.detailedInstructions,
      materialId: "",
      materialName: p.stageMaterials?.[0]?.name ?? "",
      dosage: p.stageMaterials?.[0]?.dosageMin ?? "",
      timing: p.timing || (p.startDay !== undefined ? `Ngày ${p.startDay}` : ""),
      applicationMethod: p.technique,
    })),
  } satisfies Partial<Treatment>;
}

export async function formToNewTreatment(
  form: CreateTreatmentFormData,
  id: number,
): Promise<Treatment> {
  const today = new Date().toISOString().split("T")[0];
  return {
    ...(await formToTreatment(form)),
    id,
    variety: "",
    author: form.authors[0]?.name ?? "",
    authorTitle: form.authors[0]?.qualification ?? "",
    version: "1.0",
    totalCost: getOptionLabel(budgetRangeOptions, form.budgetRange) ?? "",
    safetyRating: "medium",
    status: "active",
    createdAt: today,
  };
}
