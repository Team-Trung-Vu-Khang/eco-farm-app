import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@Team-Trung-Vu-Khang/eco-shared-ui";
import { FormField } from "../../treatment/components/TreatmentFormFields";

/** Ô chọn có nhãn; giá trị cũ nằm ngoài danh mục vẫn được giữ và hiển thị. */
export function SoilFormSelect<T extends string>({
  label,
  required,
  options,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  required?: boolean;
  options: ReadonlyArray<{ label: string; value: T }>;
  value?: string;
  onChange: (value: T) => void;
  placeholder?: string;
}) {
  const isLegacy = !!value && !options.some((option) => option.value === value);
  return (
    <FormField label={label} required={required} group>
      <Select value={value ?? ""} onValueChange={(next) => onChange(next as T)}>
        <SelectTrigger aria-label={label}>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {isLegacy && <SelectItem value={value}>{value}</SelectItem>}
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </FormField>
  );
}
