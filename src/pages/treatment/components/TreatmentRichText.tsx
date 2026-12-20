import { sanitizeHtml } from "@/shared/lib/sanitize-html";

/** Hiển thị nội dung từ trình soạn thảo (HTML), văn bản thường hoặc danh sách. */
export function TreatmentRichText({ value }: { value?: string | string[] }) {
  if (!value?.length) return null;
  if (Array.isArray(value)) {
    if (value.length === 1) return <p>{value[0]}</p>;
    return (
      <ul className="list-disc space-y-1 pl-5">
        {value.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    );
  }
  if (value.includes("<")) {
    return (
      <div
        className="rich-text-content"
        dangerouslySetInnerHTML={{ __html: sanitizeHtml(value) }}
      />
    );
  }
  return <p className="whitespace-pre-line">{value}</p>;
}
