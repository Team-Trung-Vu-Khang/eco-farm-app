import {
  Button,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@Team-Trung-Vu-Khang/eco-shared-ui";
import { Copy, Pencil, Trash2 } from "lucide-react";
import { treatmentMethodOptions } from "../data/treatment.data";
import type { Treatment } from "../types/treatment.types";
import { getOptionLabel } from "../utils/treatment-option-label";
import { treatmentTabClass } from "../utils/treatment-tab-class";
import { TreatmentAttachments } from "./TreatmentAttachments";
import { TreatmentOverview } from "./TreatmentOverview";
import { TreatmentProcedureItem } from "./TreatmentProcedureItem";
import { TreatmentRichText } from "./TreatmentRichText";
import { TreatmentSchedule } from "./TreatmentSchedule";
import { TreatmentSeverityBadge } from "./TreatmentSeverityBadge";

interface TreatmentDetailProps {
  treatment: Treatment;
  onEdit: (t: Treatment) => void;
  onDelete: (t: Treatment) => void;
  onDuplicate: (t: Treatment) => void;
  onViewMaterial: (id: string) => void;
}

export function TreatmentDetail({
  treatment,
  onEdit,
  onDelete,
  onDuplicate,
  onViewMaterial,
}: TreatmentDetailProps) {
  const procedures = treatment.procedures ?? [];
  const attachments = treatment.attachments ?? [];
  const facts = [
    ["Thời gian", treatment.totalDuration],
    ["Chi phí", treatment.totalCost],
    ["Hiệu quả", treatment.efficacyRate],
    [
      "Biện pháp chính",
      getOptionLabel(treatmentMethodOptions, treatment.primaryMethodId),
    ],
  ].filter(([, value]) => value);

  return (
    <article className="min-w-0 rounded-xl border border-slate-200 bg-white">
      <header className="p-5 sm:p-6!">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <TreatmentSeverityBadge severity={treatment.severity} />
            <span className="text-xs text-slate-600">{treatment.code}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" onClick={() => onEdit(treatment)}>
              <Pencil className="h-4 w-4" aria-hidden />
              Chỉnh sửa
            </Button>
            <Button variant="outline" size="sm" onClick={() => onDuplicate(treatment)}>
              <Copy className="h-4 w-4" aria-hidden />
              Sao chép
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="text-red-700 hover:bg-red-50 hover:text-red-800"
              onClick={() => onDelete(treatment)}
            >
              <Trash2 className="h-4 w-4" aria-hidden />
              Xóa
            </Button>
          </div>
        </div>

        <h2 className="mt-4 text-balance text-xl font-bold leading-snug text-slate-900 sm:text-2xl!">
          {treatment.name}
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          {[treatment.crop, treatment.disease].filter(Boolean).join(" · ")}
        </p>

        {facts.length > 0 && (
          <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 md:grid-cols-4!">
            {facts.map(([label, value]) => (
              <div key={label} className="min-w-0">
                <dt className="text-xs text-slate-600">{label}</dt>
                <dd className="mt-0.5 text-sm font-semibold text-slate-900">{value}</dd>
              </div>
            ))}
          </dl>
        )}
      </header>

      <Tabs defaultValue="procedure">
        <TabsList className="flex h-auto w-full justify-start! gap-6 overflow-x-auto rounded-none border-b border-slate-200 bg-transparent px-5 py-0 sm:px-6!">
          <TabsTrigger value="procedure" className={treatmentTabClass}>
            Quy trình ({procedures.length})
          </TabsTrigger>
          <TabsTrigger value="overview" className={treatmentTabClass}>
            Thông tin chung
          </TabsTrigger>
          <TabsTrigger value="media" className={treatmentTabClass}>
            Tài liệu ({attachments.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="procedure" className="mt-0 space-y-6 p-5 sm:p-6!">
          {treatment.expectedOutcomeSummary && (
            <section className="text-sm leading-6">
              <h3 className="font-semibold text-slate-900">Kết quả mong đợi</h3>
              <div className="max-w-prose text-slate-700">
                <TreatmentRichText value={treatment.expectedOutcomeSummary} />
              </div>
            </section>
          )}
          <TreatmentSchedule procedures={procedures} />
          {procedures.length > 0 ? (
            <ol>
              {procedures.map((procedure, index) => (
                <TreatmentProcedureItem
                  key={procedure.id}
                  procedure={procedure}
                  isLast={index === procedures.length - 1}
                  onViewMaterial={onViewMaterial}
                />
              ))}
            </ol>
          ) : (
            <p className="py-8 text-center text-sm text-slate-600">
              Phác đồ này chưa có bước thực hiện. Chọn Chỉnh sửa để thêm.
            </p>
          )}
        </TabsContent>
        <TabsContent value="overview" className="mt-0 p-5 sm:p-6!">
          <TreatmentOverview treatment={treatment} />
        </TabsContent>
        <TabsContent value="media" className="mt-0 p-5 sm:p-6!">
          <TreatmentAttachments items={attachments} />
        </TabsContent>
      </Tabs>
    </article>
  );
}
