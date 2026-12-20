import {
  Button,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@Team-Trung-Vu-Khang/eco-shared-ui";
import { Copy, Pencil, Trash2 } from "lucide-react";
import { TreatmentAttachments } from "../../treatment/components/TreatmentAttachments";
import { TreatmentSchedule } from "../../treatment/components/TreatmentSchedule";
import { treatmentTabClass } from "../../treatment/utils/treatment-tab-class";
import { useSoilPlanLabels } from "../hooks/useSoilPlanLabels";
import type { TreatmentAttachment, TreatmentPlan } from "../types/treatment";
import { SoilMaterialList } from "./SoilMaterialList";
import { SoilProcedureItem } from "./SoilProcedureItem";
import { SoilTreatmentBadge } from "./SoilTreatmentBadge";
import { SoilTreatmentOverview } from "./SoilTreatmentOverview";

interface SoilTreatmentPlanDetailProps {
  onDelete: (item: TreatmentPlan) => void;
  onDuplicate?: (item: TreatmentPlan) => void;
  onEdit: (item: TreatmentPlan) => void;
  selectedPlan: TreatmentPlan | null;
}

/** Gộp tệp đính kèm, video và tài liệu tham khảo; đánh lại id vì ba nguồn có thể trùng. */
function getPlanFiles(plan: TreatmentPlan): TreatmentAttachment[] {
  return [
    ...(plan.attachments ?? []),
    ...(plan.videoTutorials ?? []).map((video) => ({
      id: video.id,
      name: video.title,
      fileType: "video" as const,
      size: video.duration,
      url: video.url,
    })),
    ...(plan.relatedDocuments ?? []).map((doc) => ({
      id: doc.id,
      name: doc.name,
      fileType: doc.type === "image" ? ("image" as const) : ("pdf" as const),
      size: doc.size,
      url: doc.url,
    })),
  ].map((file, index) => ({ ...file, id: index }));
}

export function SoilTreatmentPlanDetail({
  onDelete,
  onDuplicate,
  onEdit,
  selectedPlan,
}: SoilTreatmentPlanDetailProps) {
  const labels = useSoilPlanLabels(selectedPlan ?? {});

  if (!selectedPlan) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 px-6 py-16 text-center text-sm text-slate-600">
        Chọn một phác đồ trong danh sách để xem quy trình cải tạo.
      </div>
    );
  }

  const { procedures } = selectedPlan;
  const files = getPlanFiles(selectedPlan);
  const facts = [
    ["Khu vực", selectedPlan.zone],
    ["Thời lượng", selectedPlan.duration],
    ["Đơn vị phụ trách", labels.unit],
    ["Biện pháp chính", labels.primaryMethod],
  ].filter(([, value]) => value);

  return (
    <article className="min-w-0 rounded-xl border border-slate-200 bg-white">
      <header className="p-5 sm:p-6!">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <SoilTreatmentBadge status={selectedPlan.status} />
            <span className="text-xs text-slate-600">{selectedPlan.code}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" onClick={() => onEdit(selectedPlan)}>
              <Pencil className="h-4 w-4" aria-hidden />
              Chỉnh sửa
            </Button>
            {onDuplicate && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => onDuplicate(selectedPlan)}
              >
                <Copy className="h-4 w-4" aria-hidden />
                Sao chép
              </Button>
            )}
            <Button
              variant="outline"
              size="sm"
              className="text-red-700 hover:bg-red-50 hover:text-red-800"
              onClick={() => onDelete(selectedPlan)}
            >
              <Trash2 className="h-4 w-4" aria-hidden />
              Xóa
            </Button>
          </div>
        </div>

        <h2 className="mt-4 text-balance text-xl font-bold leading-snug text-slate-900 sm:text-2xl!">
          {selectedPlan.name}
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          {[selectedPlan.cropType, selectedPlan.soilIssue].filter(Boolean).join(" · ")}
        </p>

        <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 md:grid-cols-4!">
          {facts.map(([label, value]) => (
            <div key={label} className="min-w-0">
              <dt className="text-xs text-slate-600">{label}</dt>
              <dd className="mt-0.5 text-sm font-semibold text-slate-900">{value}</dd>
            </div>
          ))}
        </dl>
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
            Tài liệu ({files.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="procedure" className="mt-0 space-y-6 p-5 sm:p-6!">
          {selectedPlan.expectedOutcomeSummary && (
            <section className="text-sm leading-6">
              <h3 className="font-semibold text-slate-900">Kết quả mong đợi</h3>
              <p className="max-w-prose whitespace-pre-line text-slate-700">
                {selectedPlan.expectedOutcomeSummary}
              </p>
            </section>
          )}
          <TreatmentSchedule procedures={procedures} />
          {procedures.length > 0 ? (
            <ol>
              {procedures.map((procedure, index) => (
                <SoilProcedureItem
                  key={procedure.id}
                  procedure={procedure}
                  isLast={index === procedures.length - 1}
                />
              ))}
            </ol>
          ) : (
            <p className="py-8 text-center text-sm text-slate-600">
              Phác đồ này chưa có giai đoạn nào. Chọn Chỉnh sửa để thêm.
            </p>
          )}
          {!!selectedPlan.materialItems?.length && (
            <section className="text-sm leading-6">
              <h3 className="mb-2 text-base font-semibold text-slate-900">
                Vật tư của cả phác đồ
              </h3>
              <SoilMaterialList items={selectedPlan.materialItems} />
            </section>
          )}
        </TabsContent>
        <TabsContent value="overview" className="mt-0 p-5 sm:p-6!">
          <SoilTreatmentOverview plan={selectedPlan} />
        </TabsContent>
        <TabsContent value="media" className="mt-0 p-5 sm:p-6!">
          <TreatmentAttachments items={files} />
        </TabsContent>
      </Tabs>
    </article>
  );
}
