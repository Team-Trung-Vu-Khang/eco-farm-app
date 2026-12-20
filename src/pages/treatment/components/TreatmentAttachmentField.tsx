import { Upload } from "lucide-react";
import { useRef, useState } from "react";
import type { TreatmentAttachment } from "../types/treatment.types";
import { FormField, RemoveButton } from "./TreatmentFormFields";

function getFileType(file: File): TreatmentAttachment["fileType"] | undefined {
  if (file.type === "application/pdf") return "pdf";
  if (file.type.startsWith("image/")) return "image";
  if (file.type.startsWith("video/")) return "video";
  return undefined;
}

const formatSize = (bytes: number) =>
  bytes >= 1024 * 1024
    ? `${(bytes / 1024 / 1024).toFixed(1)} MB`
    : `${(bytes / 1024).toFixed(1)} KB`;

export function TreatmentAttachmentField({
  label,
  items,
  onAdd,
  onRemove,
}: {
  label: string;
  items: TreatmentAttachment[];
  onAdd: (items: TreatmentAttachment[]) => void;
  onRemove: (id: number) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string>();

  const addFiles = (files: File[]) => {
    const now = Date.now();
    const accepted = files.flatMap((file, index) => {
      const fileType = getFileType(file);
      return fileType
        ? [
            {
              id: now + index,
              name: file.name,
              fileType,
              size: formatSize(file.size),
              url: URL.createObjectURL(file),
            },
          ]
        : [];
    });
    setError(
      accepted.length < files.length
        ? "Một số tệp bị bỏ qua. Chỉ nhận PDF, ảnh và video."
        : undefined,
    );
    if (accepted.length > 0) onAdd(accepted);
  };

  return (
    <FormField label={label} error={error} group>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          addFiles(Array.from(event.dataTransfer.files));
        }}
        className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed px-4 py-5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-primary ${
          dragging
            ? "border-emerald-600 bg-emerald-50 text-emerald-900"
            : "border-slate-300 text-slate-700 hover:border-emerald-600 hover:bg-slate-50"
        }`}
      >
        <Upload className="h-4 w-4 shrink-0" aria-hidden />
        Chọn hoặc kéo thả PDF, ảnh, video
      </button>
      <input
        ref={inputRef}
        type="file"
        multiple
        hidden
        accept="application/pdf,image/*,video/*"
        onChange={(event) => {
          addFiles(Array.from(event.target.files ?? []));
          event.target.value = "";
        }}
      />
      {items.length > 0 && (
        <ul className="mt-2 divide-y divide-slate-200">
          {items.map((item) => (
            <li key={item.id} className="flex items-center gap-3 py-1.5 text-sm">
              <span className="min-w-0 flex-1 truncate font-medium text-slate-900">
                {item.name}
              </span>
              <span className="shrink-0 text-xs text-slate-600">{item.size}</span>
              <RemoveButton label={`Bỏ ${item.name}`} onClick={() => onRemove(item.id)} />
            </li>
          ))}
        </ul>
      )}
    </FormField>
  );
}
