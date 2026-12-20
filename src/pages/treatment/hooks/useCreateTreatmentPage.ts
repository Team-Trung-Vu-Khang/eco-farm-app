import { useToast } from "@Team-Trung-Vu-Khang/eco-shared-ui";
import { useCallback, useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useTreatmentStore } from "@/stores/useTreatmentStore";
import type { CreateTreatmentFormData } from "../types/createTreatment.types";
import {
  createEmptyForm,
  formToNewTreatment,
  formToTreatment,
  treatmentToForm,
} from "../utils/treatment-form-data";

/** Nhận giá trị mới hoặc hàm cập nhật từ giá trị hiện tại. */
export type UpdateTreatmentForm = <K extends keyof CreateTreatmentFormData>(
  key: K,
  value:
    | CreateTreatmentFormData[K]
    | ((current: CreateTreatmentFormData[K]) => CreateTreatmentFormData[K]),
) => void;

export interface TreatmentFormStepProps {
  form: CreateTreatmentFormData;
  updateForm: UpdateTreatmentForm;
}

export function useCreateTreatmentPage(id?: string) {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { treatments, addTreatment, updateTreatment } = useTreatmentStore();
  const [existing] = useState(() =>
    id ? treatments.find((t) => String(t.id) === id) : undefined,
  );
  // Trình soạn thảo chỉ đọc nội dung khi mount, nên form giữ null tới khi nạp xong.
  const [form, setForm] = useState<CreateTreatmentFormData | null>(() =>
    id ? null : createEmptyForm(),
  );
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!existing) return;
    let active = true;
    void treatmentToForm(existing).then((data) => {
      if (active) setForm(data);
    });
    return () => {
      active = false;
    };
  }, [existing]);

  const updateForm = useCallback<UpdateTreatmentForm>((key, value) => {
    type Value = CreateTreatmentFormData[typeof key];
    setForm((prev) => {
      if (!prev) return prev;
      const next =
        typeof value === "function"
          ? (value as (current: Value) => Value)(prev[key])
          : value;
      return { ...prev, [key]: next };
    });
  }, []);

  const goBack = () => setLocation("/treatment");

  const save = async () => {
    if (!form || saving) return;
    setSaving(true);
    try {
      if (existing) {
        updateTreatment(existing.id, await formToTreatment(form));
      } else {
        const nextId = Math.max(...treatments.map((t) => t.id), 0) + 1;
        addTreatment(await formToNewTreatment(form, nextId));
      }
      toast({
        title: existing ? "Đã lưu thay đổi" : "Đã tạo phác đồ",
        description: form.name,
      });
      goBack();
    } catch (error) {
      console.error("Không lưu được phác đồ:", error);
      toast({
        title: "Chưa lưu được phác đồ",
        description: "Nội dung vẫn còn trên trang. Hãy thử lưu lại.",
        variant: "destructive",
      });
      setSaving(false);
    }
  };

  return { form, updateForm, save, saving, goBack, notFound: !!id && !existing };
}
