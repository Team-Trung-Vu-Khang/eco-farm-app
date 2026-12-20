import { Button } from "@Team-Trung-Vu-Khang/eco-shared-ui";
import type { SearchFilters, Treatment } from "../types/treatment.types";
import { TreatmentListItem } from "./TreatmentListItem";
import { TreatmentSearchBar } from "./TreatmentSearchBar";

interface TreatmentSidebarProps {
  filteredData: Treatment[];
  searchFilters: SearchFilters;
  setSearchFilters: React.Dispatch<React.SetStateAction<SearchFilters>>;
  selectedId: number | null;
  onSelect: (id: number) => void;
  onResetFilters: () => void;
}

export function TreatmentSidebar({
  filteredData,
  searchFilters,
  setSearchFilters,
  selectedId,
  onSelect,
  onResetFilters,
}: TreatmentSidebarProps) {
  return (
    <aside
      aria-label="Danh sách phác đồ"
      className="min-w-0 self-start rounded-xl border border-slate-200 bg-white"
    >
      <div className="border-b border-slate-200 p-3">
        <TreatmentSearchBar
          filters={searchFilters}
          onFiltersChange={setSearchFilters}
        />
      </div>

      <div className="p-2">
        <p className="px-3 py-1.5 text-xs text-slate-600" aria-live="polite">
          {filteredData.length} phác đồ
        </p>
        {filteredData.length > 0 ? (
          <div className="max-h-80 space-y-1 overflow-y-auto p-px xl:max-h-[60vh]">
            {filteredData.map((item) => (
              <TreatmentListItem
                key={item.id}
                treatment={item}
                isSelected={selectedId === item.id}
                onClick={() => onSelect(item.id)}
              />
            ))}
          </div>
        ) : (
          <div className="px-3 py-8 text-center">
            <p className="text-sm text-slate-600">
              Không có phác đồ nào khớp bộ lọc.
            </p>
            <Button variant="outline" size="sm" className="mt-3" onClick={onResetFilters}>
              Xóa bộ lọc
            </Button>
          </div>
        )}
      </div>
    </aside>
  );
}
