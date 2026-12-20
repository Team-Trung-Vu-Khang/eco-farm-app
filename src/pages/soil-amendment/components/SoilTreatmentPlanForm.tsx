import { StepperForm } from "@Team-Trung-Vu-Khang/eco-shared-ui";
import type { Dispatch, ReactNode, SetStateAction } from "react";
import { scrollToTop } from "../../treatment/utils/scroll-to-top";
import type { TreatmentPlanFormData } from "../types/treatment";
import {
  getSoilFormIssues,
  soilTreatmentFormSteps,
  type SoilTreatmentStepId,
  type UpdateSoilTreatmentForm,
} from "../utils/soil-treatment-form";
import { SoilFormGeneralStep } from "./SoilFormGeneralStep";
import { SoilFormMethodStep } from "./SoilFormMethodStep";
import { SoilFormProcedureStep } from "./SoilFormProcedureStep";
import { SoilFormReviewStep } from "./SoilFormReviewStep";
import { SoilFormScopeStep } from "./SoilFormScopeStep";

interface SoilTreatmentPlanFormProps {
  form: TreatmentPlanFormData;
  isEdit: boolean;
  onCancel: () => void;
  onSubmit: () => void;
  setForm: Dispatch<SetStateAction<TreatmentPlanFormData>>;
}

export function SoilTreatmentPlanForm({
  form,
  isEdit,
  onCancel,
  onSubmit,
  setForm,
}: SoilTreatmentPlanFormProps) {
  const updateForm: UpdateSoilTreatmentForm = (key, value) =>
    setForm((current) => ({
      ...current,
      [key]: typeof value === "function" ? value(current[key]) : value,
    }));

  const issues = getSoilFormIssues(form);
  const props = { form, updateForm };
  const contents: Record<SoilTreatmentStepId, ReactNode> = {
    general: <SoilFormGeneralStep {...props} />,
    scope: <SoilFormScopeStep {...props} />,
    methods: <SoilFormMethodStep {...props} />,
    procedures: <SoilFormProcedureStep {...props} />,
    review: <SoilFormReviewStep form={form} />,
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6!">
      <StepperForm
        steps={soilTreatmentFormSteps.map(({ id, title }) => ({
          id,
          title,
          isValid: issues[id].length === 0,
          content: (
            <div key={id}>
              {contents[id]}
              {issues[id].length > 0 && (
                <p aria-live="polite" className="mt-6 text-sm text-slate-700">
                  Cần hoàn thiện: {issues[id].join(", ")}
                </p>
              )}
            </div>
          ),
        }))}
        completeLabel={isEdit ? "Lưu thay đổi" : "Tạo phác đồ"}
        onComplete={onSubmit}
        onCancel={onCancel}
        onStepChange={scrollToTop}
      />
    </div>
  );
}
