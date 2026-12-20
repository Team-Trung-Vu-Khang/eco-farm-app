import PageWrapper from "@/components/PageWrapper";
import { Button, DeleteDialog } from "@Team-Trung-Vu-Khang/eco-shared-ui";
import { Plus } from "lucide-react";
import { useRef } from "react";
import { useLocation } from "wouter";
import { MaterialDetailModal } from "./components/MaterialDetailModal";
import { TreatmentDetail } from "./components/TreatmentDetail";
import { TreatmentSeverityStats } from "./components/TreatmentSeverityStats";
import { TreatmentSidebar } from "./components/TreatmentSidebar";
import { useTreatmentPage } from "./hooks/useTreatmentPage";

export default function TreatmentPage() {
  const [, setLocation] = useLocation();
  const {
    filteredData,
    selectedId,
    setSelectedId,
    selectedTreatment,
    deleteOpen,
    setDeleteOpen,
    searchFilters,
    setSearchFilters,
    materialModalOpen,
    setMaterialModalOpen,
    selectedMaterial,
    severityCounts,
    severityConfig,
    handleEdit,
    handleDelete,
    handleDuplicate,
    handleConfirmDelete,
    handleViewMaterial,
    handleResetFilters,
  } = useTreatmentPage();

  const detailRef = useRef<HTMLDivElement>(null);

  // Dưới breakpoint xl, chi tiết nằm dưới danh sách nên cần cuộn tới sau khi chọn.
  const handleSelect = (id: number) => {
    setSelectedId(id);
    if (window.matchMedia("(min-width: 1280px)").matches) return;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    detailRef.current?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <PageWrapper
      title="Phác đồ điều trị"
      description="Tra cứu quy trình xử lý sâu bệnh theo mức độ và cây trồng"
      actions={
        <Button
          onClick={() => setLocation("/treatment/create")}
        >
          <Plus className="h-4 w-4" aria-hidden />
          Thêm phác đồ mới
        </Button>
      }
    >
      <div className="space-y-4">
        <TreatmentSeverityStats
          severityConfig={severityConfig}
          severityCounts={severityCounts}
          value={searchFilters.severity}
          onChange={(severity) =>
            setSearchFilters((prev) => ({ ...prev, severity }))
          }
        />

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-[300px_minmax(0,1fr)]">
          <TreatmentSidebar
            filteredData={filteredData}
            searchFilters={searchFilters}
            setSearchFilters={setSearchFilters}
            selectedId={selectedId}
            onSelect={handleSelect}
            onResetFilters={handleResetFilters}
          />

          <div ref={detailRef} className="min-w-0 scroll-mt-20">
            {selectedTreatment ? (
              <TreatmentDetail
                treatment={selectedTreatment}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onDuplicate={handleDuplicate}
                onViewMaterial={handleViewMaterial}
              />
            ) : (
              <div className="rounded-xl border border-dashed border-slate-300 px-6 py-16 text-center text-sm text-slate-600">
                Chọn một phác đồ trong danh sách để xem quy trình điều trị.
              </div>
            )}
          </div>
        </div>
      </div>

      <DeleteDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        onConfirm={handleConfirmDelete}
      />

      <MaterialDetailModal
        material={selectedMaterial}
        open={materialModalOpen}
        onOpenChange={setMaterialModalOpen}
      />
    </PageWrapper>
  );
}
