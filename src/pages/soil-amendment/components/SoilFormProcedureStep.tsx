import { Button } from "@Team-Trung-Vu-Khang/eco-shared-ui";
import { Plus } from "lucide-react";
import { useState } from "react";
import { TreatmentAttachmentField } from "../../treatment/components/TreatmentAttachmentField";
import { FormSection } from "../../treatment/components/TreatmentFormFields";
import { TreatmentSchedule } from "../../treatment/components/TreatmentSchedule";
import { createSoilProcedure, type SoilTreatmentStepProps } from "../utils/soil-treatment-form";
import { SoilProcedureEditor } from "./SoilProcedureEditor";

export function SoilFormProcedureStep({ form, updateForm }: SoilTreatmentStepProps) {
  const procedures = form.procedures ?? [];
  const [openId, setOpenId] = useState<number | null>(procedures[0]?.id ?? null);

  const addProcedure = () => {
    const procedure = createSoilProcedure(procedures.length + 1);
    updateForm("procedures", (current) => [...(current ?? []), procedure]);
    setOpenId(procedure.id);
  };

  const addButton = (
    <Button type="button" variant="outline" size="sm" onClick={addProcedure}>
      <Plus className="h-4 w-4" aria-hidden />
      Thêm giai đoạn
    </Button>
  );

  return (
    <>
      <FormSection title="Các giai đoạn" action={procedures.length > 0 && addButton}>
        <TreatmentSchedule procedures={procedures} />
        {procedures.length > 0 ? (
          <ol className="space-y-3">
            {procedures.map((procedure) => (
              <SoilProcedureEditor
                key={procedure.id}
                procedure={procedure}
                open={openId === procedure.id}
                onToggle={() =>
                  setOpenId((current) => (current === procedure.id ? null : procedure.id))
                }
                onUpdate={(update) =>
                  updateForm("procedures", (current) =>
                    current?.map((p) => (p.id === procedure.id ? update(p) : p)),
                  )
                }
                onRemove={() =>
                  updateForm("procedures", (current) =>
                    current
                      ?.filter((p) => p.id !== procedure.id)
                      .map((p, index) => ({ ...p, stepNumber: index + 1 })),
                  )
                }
              />
            ))}
          </ol>
        ) : (
          <div className="rounded-lg border border-dashed border-slate-300 px-4 py-10 text-center">
            <p className="mb-3 text-sm text-slate-600">
              Chia phác đồ thành các giai đoạn theo ngày, mỗi giai đoạn có hướng dẫn và
              vật tư riêng.
            </p>
            {addButton}
          </div>
        )}
      </FormSection>

      <FormSection title="Tài liệu">
        <TreatmentAttachmentField
          label="Tệp hướng dẫn"
          items={form.attachments ?? []}
          onAdd={(items) =>
            updateForm("attachments", (current) => [...(current ?? []), ...items])
          }
          onRemove={(id) =>
            updateForm("attachments", (current) => current?.filter((a) => a.id !== id))
          }
        />
      </FormSection>
    </>
  );
}
