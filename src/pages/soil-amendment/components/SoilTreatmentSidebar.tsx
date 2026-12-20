import {
  Button,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@Team-Trung-Vu-Khang/eco-shared-ui";
import { Search } from "lucide-react";
import { treatmentPlanIntensityOptions } from "../data/soilAmendmentTreatmentData";
import type { TreatmentPlan } from "../types/treatment";
import { SoilTreatmentBadge } from "./SoilTreatmentBadge";

interface SoilTreatmentSidebarProps {
  filterIntensity: string;
  filteredData: TreatmentPlan[];
  onResetFilters: () => void;
  onSelect: (id: number) => void;
  searchKeyword: string;
  selectedId: number | null;
  setFilterIntensity: (value: string) => void;
  setSearchKeyword: (value: string) => void;
}

export function SoilTreatmentSidebar({
  filterIntensity,
  filteredData,
  onResetFilters,
  onSelect,
  searchKeyword,
  selectedId,
  setFilterIntensity,
  setSearchKeyword,
}: SoilTreatmentSidebarProps) {
  return (
    <aside
      aria-label="Danh sách phác đồ"
      className="min-w-0 self-start rounded-xl border border-slate-200 bg-white"
    >
      <div className="space-y-2 border-b border-slate-200 p-3">
        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-slate-500"
            aria-hidden
          />
          <Input
            aria-label="Tìm kiếm phác đồ"
            placeholder="Tìm tên, mã, hiện trạng"
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
            className="pl-9!"
          />
        </div>
        <Select
          value={filterIntensity || "all"}
          onValueChange={(value) => setFilterIntensity(value === "all" ? "" : value)}
        >
          <SelectTrigger aria-label="Lọc theo cường độ">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Mọi cường độ</SelectItem>
            {treatmentPlanIntensityOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                Cường độ {option.label.toLowerCase()}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="p-2">
        <p className="px-3 py-1.5 text-xs text-slate-600" aria-live="polite">
          {filteredData.length} phác đồ
        </p>
        {filteredData.length > 0 ? (
          <div className="max-h-80 space-y-1 overflow-y-auto p-px xl:max-h-[60vh]">
            {filteredData.map((item) => {
              const isSelected = selectedId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isSelected ? "true" : undefined}
                  onClick={() => onSelect(item.id)}
                  className={`w-full cursor-pointer rounded-lg p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-primary ${
                    isSelected
                      ? "bg-emerald-50 ring-1 ring-emerald-600"
                      : "hover:bg-slate-50"
                  }`}
                >
                  <SoilTreatmentBadge status={item.status} />
                  <span className="mt-2 line-clamp-2 text-sm font-semibold leading-snug text-slate-900">
                    {item.name}
                  </span>
                  <span className="mt-1.5 block text-xs text-slate-600">
                    {[item.cropType, item.duration].filter(Boolean).join(" · ")}
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="px-3 py-8 text-center">
            <p className="text-sm text-slate-600">Không có phác đồ nào khớp bộ lọc.</p>
            <Button variant="outline" size="sm" className="mt-3" onClick={onResetFilters}>
              Xóa bộ lọc
            </Button>
          </div>
        )}
      </div>
    </aside>
  );
}
