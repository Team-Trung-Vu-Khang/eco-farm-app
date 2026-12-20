import { ExternalLink, FileText, Image, PlayCircle } from "lucide-react";
import type { TreatmentAttachment } from "../types/treatment.types";

const fileTypes = {
  video: { icon: PlayCircle, label: "Video" },
  pdf: { icon: FileText, label: "PDF" },
  image: { icon: Image, label: "Hình ảnh" },
};

export function TreatmentAttachments({ items }: { items: TreatmentAttachment[] }) {
  if (items.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-slate-600">
        Chưa có video hoặc tài liệu. Chọn Chỉnh sửa để đính kèm.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-slate-200">
      {items.map((item) => {
        const { icon: Icon, label } = fileTypes[item.fileType] ?? fileTypes.pdf;
        return (
          <li key={item.id} className="flex items-center gap-3 py-3 first:pt-0">
            <Icon className="h-5 w-5 shrink-0 text-emerald-700" aria-hidden />
            <div className="min-w-0 flex-1">
              <p className="break-words text-sm font-medium text-slate-900">{item.name}</p>
              <p className="text-xs text-slate-600">
                {[label, item.size].filter(Boolean).join(" · ")}
              </p>
            </div>
            {item.url && /^(https?:|blob:|\/)/.test(item.url) && (
              <a
                href={item.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`Mở ${item.name}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-800 hover:underline"
              >
                Mở <ExternalLink className="h-4 w-4" aria-hidden />
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}
