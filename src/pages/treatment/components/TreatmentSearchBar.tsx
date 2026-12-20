import { useState } from "react";
import { Search, Filter, X, ChevronUp } from "lucide-react";
import {
  Button,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@Team-Trung-Vu-Khang/eco-shared-ui";
import { cropTypes, crops, diseases } from "../data/treatment.data";
import type { SearchFilters } from "../types/treatment.types";

interface TreatmentSearchBarProps {
  filters: SearchFilters;
  onFiltersChange: (filters: SearchFilters) => void;
}

export function TreatmentSearchBar({
  filters,
  onFiltersChange,
}: TreatmentSearchBarProps) {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const updateFilter = (key: keyof SearchFilters, value: string) => {
    const filterValue = value === "all" ? "" : value;
    onFiltersChange({ ...filters, [key]: filterValue });
  };

  const clearFilters = () => {
    onFiltersChange({
      keyword: "",
      cropType: "",
      crop: "",
      variety: "",
      disease: "",
      severity: "",
      status: "",
    });
  };

  // Get cascading options
  const availableCrops = filters.cropType
    ? crops[filters.cropType as keyof typeof crops] || []
    : [];

  const activeFilterCount =
    [filters.cropType, filters.crop, filters.disease].filter(Boolean).length;

  return (
    <div className="space-y-3">
      {/* Basic Search Row */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 z-20" />
          <Input
            aria-label="Tìm kiếm phác đồ"
            placeholder="Tìm tên, mã, bệnh"
            value={filters.keyword}
            onChange={(e) => updateFilter("keyword", e.target.value)}
            className="pl-10 h-10 bg-gray-50 border-gray-200 focus:bg-white transition-colors w-full"
          />
        </div>
        <Button
          variant="outline"
          size="icon"
          aria-label="Bộ lọc nâng cao"
          aria-expanded={showAdvanced}
          className={`h-10 w-10 shrink-0 border-gray-200 ${showAdvanced || activeFilterCount > 0 ? "bg-green-50 text-green-600 border-green-200" : "bg-white text-slate-600 hover:bg-slate-50"}`}
          onClick={() => setShowAdvanced(!showAdvanced)}
        >
          <Filter className="w-4 h-4" />
        </Button>
      </div>

      {/* Active Filters Summary (if collapsed) */}
      {!showAdvanced && activeFilterCount > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {Object.entries(filters).map(([key, value]) => {
            if (!value || key === "keyword" || key === "severity") return null;
            return (
              <button
                key={key}
                type="button"
                aria-label={`Bỏ lọc ${value}`}
                className="inline-flex cursor-pointer items-center gap-1 rounded-md bg-emerald-50 px-2 py-1 text-xs text-emerald-800 transition-colors hover:bg-emerald-100"
                onClick={() =>
                  onFiltersChange({
                    ...filters,
                    [key]: "",
                    ...(key === "cropType" ? { crop: "", variety: "" } : {}),
                  })
                }
              >
                {value} <X className="h-3 w-3" />
              </button>
            );
          })}
        </div>
      )}

      {/* Advanced Search Panel */}
      {showAdvanced && (
        <div className="space-y-3 pt-2 animate-in slide-in-from-top-2 duration-200">
          <div className="grid grid-cols-1 gap-3">
            {/* Loại cây & Cây trồng Row */}
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1.5">
                <Label className="text-xs font-medium text-slate-600">
                  Loại cây
                </Label>
                <Select
                  value={filters.cropType || "all"}
                  onValueChange={(value) =>
                    onFiltersChange({
                      ...filters,
                      cropType: value === "all" ? "" : value,
                      crop: "",
                      variety: "",
                    })
                  }
                >
                  <SelectTrigger className="h-9 text-sm">
                    <SelectValue placeholder="Tất cả" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tất cả</SelectItem>
                    {cropTypes.map((type) => (
                      <SelectItem key={type.id} value={type.name}>
                        {type.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs font-medium text-slate-600">
                  Cây trồng
                </Label>
                <Select
                  value={filters.crop || "all"}
                  onValueChange={(value) =>
                    onFiltersChange({
                      ...filters,
                      crop: value === "all" ? "" : value,
                      variety: "",
                    })
                  }
                  disabled={!filters.cropType}
                >
                  <SelectTrigger className="h-9 text-sm">
                    <SelectValue placeholder="Tất cả" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tất cả</SelectItem>
                    {availableCrops.map((crop) => (
                      <SelectItem key={crop} value={crop}>
                        {crop}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Bệnh/Sâu */}
            <div>
              <div className="space-y-1.5">
                <Label className="text-xs font-medium text-slate-600">
                  Bệnh/Sâu
                </Label>
                <Select
                  value={filters.disease || "all"}
                  onValueChange={(value) => updateFilter("disease", value)}
                >
                  <SelectTrigger className="h-9 text-sm">
                    <SelectValue placeholder="Tất cả" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tất cả</SelectItem>
                    {diseases.map((disease) => (
                      <SelectItem key={disease} value={disease}>
                        {disease}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <div className="flex justify-between pt-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="text-xs h-7 text-gray-500 hover:text-red-500 px-2"
            >
              Xóa bộ lọc
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowAdvanced(false)}
              className="text-xs h-7 text-green-600 px-2"
            >
              <ChevronUp className="w-3 h-3 mr-1" /> Thu gọn
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
