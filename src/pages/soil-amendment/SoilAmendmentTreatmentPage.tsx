import PageWrapper from "@/components/PageWrapper";
import { Button, DeleteDialog } from "@Team-Trung-Vu-Khang/eco-shared-ui";
import { ArrowLeft, Plus } from "lucide-react";
import { useRef, useState } from "react";
import { scrollToTop } from "../treatment/utils/scroll-to-top";
import { SoilTreatmentPlanDetail } from "./components/SoilTreatmentPlanDetail";
import { SoilTreatmentPlanForm } from "./components/SoilTreatmentPlanForm";
import { SoilTreatmentSidebar } from "./components/SoilTreatmentSidebar";
import { SoilTreatmentStats } from "./components/SoilTreatmentStats";
import { useSoilAmendmentTreatmentPage } from "./hooks/useSoilAmendmentTreatmentPage";
import type { TreatmentPlan } from "./types/treatment";

export default function SoilAmendmentTreatmentPage() {
  const [screen, setScreen] = useState<"list" | "form">("list");
  const detailRef = useRef<HTMLDivElement>(null);
  const page = useSoilAmendmentTreatmentPage();
  const isEdit = !!page.editingItem;

  const showScreen = (next: "list" | "form") => {
    setScreen(next);
    scrollToTop();
  };

  const handleCreate = () => {
    page.handleCreate();
    showScreen("form");
  };

  const handleEdit = (item: TreatmentPlan) => {
    page.handleEdit(item);
    showScreen("form");
  };

  const handleSubmit = () => {
    page.handleSubmit();
    showScreen("list");
  };

  // Dưới breakpoint xl, chi tiết nằm dưới danh sách nên cần cuộn tới sau khi chọn.
  const handleSelect = (id: number) => {
    page.setSelectedId(id);
    if (window.matchMedia("(min-width: 1280px)").matches) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    detailRef.current?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  };

  if (screen === "form") {
    return (
      <PageWrapper
        overflow="visible"
        title={isEdit ? "Chỉnh sửa phác đồ cải tạo đất" : "Tạo phác đồ cải tạo đất"}
        description={isEdit ? page.editingItem?.name : "Các mục có dấu * là bắt buộc"}
        actions={
          <Button variant="outline" onClick={() => showScreen("list")}>
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Danh sách phác đồ
          </Button>
        }
      >
        <SoilTreatmentPlanForm
          form={page.formData}
          isEdit={isEdit}
          onCancel={() => showScreen("list")}
          onSubmit={handleSubmit}
          setForm={page.setFormData}
        />
      </PageWrapper>
    );
  }

  return (
    <PageWrapper
      title="Cải tạo đất"
      description="Tra cứu phác đồ cải tạo theo hiện trạng đất"
      actions={
        <Button onClick={handleCreate}>
          <Plus className="h-4 w-4" aria-hidden />
          Thêm phác đồ mới
        </Button>
      }
    >
      <div className="space-y-4">
        <SoilTreatmentStats
          statusCounts={page.statusCounts}
          value={page.filterStatus}
          onChange={page.setFilterStatus}
        />

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-[300px_minmax(0,1fr)]">
          <SoilTreatmentSidebar
            filterIntensity={page.filterIntensity}
            filteredData={page.filteredData}
            onResetFilters={page.handleResetFilters}
            onSelect={handleSelect}
            searchKeyword={page.searchKeyword}
            selectedId={page.selectedId}
            setFilterIntensity={page.setFilterIntensity}
            setSearchKeyword={page.setSearchKeyword}
          />
          <div ref={detailRef} className="min-w-0 scroll-mt-20">
            <SoilTreatmentPlanDetail
              key={page.selectedId}
              onDelete={page.handleDelete}
              onDuplicate={page.handleDuplicate}
              onEdit={handleEdit}
              selectedPlan={page.selectedPlan}
            />
          </div>
        </div>
      </div>

      <DeleteDialog
        open={page.deleteOpen}
        onOpenChange={page.setDeleteOpen}
        onConfirm={page.handleConfirmDelete}
        title="Xóa phác đồ"
        description="Phác đồ sẽ bị xóa khỏi danh sách. Bạn có chắc chắn muốn xóa?"
      />
    </PageWrapper>
  );
}
