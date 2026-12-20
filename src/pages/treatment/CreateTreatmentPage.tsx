import PageWrapper from "@/components/PageWrapper";
import { Button, StepperForm } from "@Team-Trung-Vu-Khang/eco-shared-ui";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { useParams } from "wouter";
import { TreatmentFormGeneralStep } from "./components/TreatmentFormGeneralStep";
import { TreatmentFormMethodStep } from "./components/TreatmentFormMethodStep";
import { TreatmentFormProcedureStep } from "./components/TreatmentFormProcedureStep";
import { TreatmentFormReviewStep } from "./components/TreatmentFormReviewStep";
import { TreatmentFormScopeStep } from "./components/TreatmentFormScopeStep";
import { useCreateTreatmentPage } from "./hooks/useCreateTreatmentPage";
import { scrollToTop } from "./utils/scroll-to-top";
import {
  getFormIssues,
  treatmentFormSteps,
  type TreatmentFormStepId,
} from "./utils/treatment-form-validation";

export default function CreateTreatmentPage() {
  const { id } = useParams<{ id: string }>();
  // Đổi key để chuyển giữa tạo và sửa không giữ lại dữ liệu của form trước.
  return <TreatmentFormPage key={id ?? "new"} id={id} />;
}

function TreatmentFormPage({ id }: { id?: string }) {
  const isEdit = !!id;
  const { form, updateForm, save, saving, goBack, notFound } = useCreateTreatmentPage(id);

  const getSteps = () => {
    if (!form) return [];
    const issues = getFormIssues(form);
    const props = { form, updateForm };
    const contents: Record<TreatmentFormStepId, ReactNode> = {
      general: <TreatmentFormGeneralStep {...props} />,
      scope: <TreatmentFormScopeStep {...props} />,
      methods: <TreatmentFormMethodStep {...props} />,
      procedures: <TreatmentFormProcedureStep {...props} />,
      review: <TreatmentFormReviewStep form={form} />,
    };
    return treatmentFormSteps.map(({ id: stepId, title }) => ({
      id: stepId,
      title,
      isValid: issues[stepId].length === 0,
      content: (
        // Key theo bước để trình soạn thảo không giữ nội dung của bước trước.
        <div key={stepId}>
          {contents[stepId]}
          {issues[stepId].length > 0 && (
            <p aria-live="polite" className="mt-6 text-sm text-slate-700">
              Cần hoàn thiện: {issues[stepId].join(", ")}
            </p>
          )}
        </div>
      ),
    }));
  };

  return (
    <PageWrapper
      overflow="visible"
      title={isEdit ? "Chỉnh sửa phác đồ" : "Tạo phác đồ"}
      description={isEdit ? form?.name : "Các mục có dấu * là bắt buộc"}
      actions={
        <Button variant="outline" onClick={goBack}>
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Danh sách phác đồ
        </Button>
      }
    >
      {form ? (
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6!">
          <StepperForm
            steps={getSteps()}
            loading={saving}
            completeLabel={isEdit ? "Lưu thay đổi" : "Tạo phác đồ"}
            onComplete={() => void save()}
            onCancel={goBack}
            onStepChange={scrollToTop}
          />
        </div>
      ) : (
        <p
          role="status"
          className="rounded-xl border border-slate-200 bg-white px-6 py-16 text-center text-sm text-slate-600"
        >
          {notFound
            ? "Không tìm thấy phác đồ này. Có thể phác đồ đã bị xóa."
            : "Đang tải phác đồ"}
        </p>
      )}
    </PageWrapper>
  );
}
