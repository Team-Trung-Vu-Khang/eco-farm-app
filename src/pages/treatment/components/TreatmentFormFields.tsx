import {
  Editor,
  Input,
  type SerializedEditorState,
} from "@Team-Trung-Vu-Khang/eco-shared-ui";
import { X } from "lucide-react";
import { useId, useState, type KeyboardEvent, type ReactNode } from "react";

// Mặc định của Editor là 500 ký tự, nội dung dài hơn sẽ bị cắt ngay khi mở.
const MAX_RICH_TEXT_LENGTH = 10000;

export function FormSection({
  title,
  action,
  children,
}: {
  title: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="border-t border-slate-200 py-6 first:border-t-0 first:pt-0 last:pb-0">
      <div className="mb-4 flex min-h-8 flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-semibold text-slate-900">{title}</h3>
        {action}
      </div>
      <div className="space-y-5">{children}</div>
    </section>
  );
}

/** Nhãn bọc quanh ô nhập; dùng `group` khi bên trong có nhiều nút hoặc trình soạn thảo. */
export function FormField({
  label,
  required,
  hint,
  error,
  group,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  group?: boolean;
  children: ReactNode;
}) {
  const labelId = useId();
  const Wrapper = group ? "div" : "label";
  return (
    <Wrapper
      className="block min-w-0"
      {...(group ? { role: "group", "aria-labelledby": labelId } : {})}
    >
      <span id={labelId} className="mb-1.5 block text-sm font-medium text-slate-900">
        {label}
        {required && <span className="text-red-700"> *</span>}
      </span>
      {children}
      {error ? (
        <span role="alert" className="mt-1.5 block text-xs text-red-700">
          {error}
        </span>
      ) : (
        hint && <span className="mt-1.5 block text-xs text-slate-600">{hint}</span>
      )}
    </Wrapper>
  );
}

export function RichTextField({
  label,
  hint,
  value,
  onChange,
}: {
  label: string;
  hint?: string;
  value: unknown;
  onChange: (value: SerializedEditorState) => void;
}) {
  const isState = !!value && typeof value === "object" && "root" in value;
  return (
    <FormField label={label} hint={hint} group>
      <Editor
        maxLength={MAX_RICH_TEXT_LENGTH}
        contentEditableClassname="min-h-[120px] max-h-[320px] h-auto overflow-y-auto"
        initialText={typeof value === "string" ? value : ""}
        editorSerializedState={isState ? (value as SerializedEditorState) : undefined}
        onSerializedChange={onChange}
      />
    </FormField>
  );
}

/** Ô nhập tự do kèm danh sách gợi ý. */
export function SuggestInput({
  options,
  ...props
}: { options: ReadonlyArray<string> } & React.ComponentProps<typeof Input>) {
  const listId = useId();
  return (
    <>
      <Input {...props} list={listId} autoComplete="off" />
      <datalist id={listId}>
        {options.map((option) => (
          <option key={option} value={option} />
        ))}
      </datalist>
    </>
  );
}

export function TagInput({
  label,
  values,
  onChange,
  placeholder,
}: {
  label: string;
  values: string[];
  onChange: (next: string[]) => void;
  placeholder: string;
}) {
  const [draft, setDraft] = useState("");

  const addTag = () => {
    const tag = draft.trim().replace(/^#/, "");
    if (tag && !values.includes(tag)) onChange([...values, tag]);
    setDraft("");
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== "Enter" || event.nativeEvent.isComposing) return;
    event.preventDefault();
    addTag();
  };

  return (
    <FormField label={label} hint="Nhấn Enter để thêm từng mục" group>
      <Input
        aria-label={label}
        value={draft}
        placeholder={placeholder}
        onChange={(event) => setDraft(event.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={addTag}
      />
      {values.length > 0 && (
        <ul className="mt-2 flex flex-wrap gap-2">
          {values.map((tag) => (
            <li
              key={tag}
              className="inline-flex items-center gap-1 rounded-md bg-emerald-50 py-1 pl-2 pr-1 text-sm text-emerald-900"
            >
              {tag}
              <button
                type="button"
                aria-label={`Bỏ ${tag}`}
                className="cursor-pointer rounded p-0.5 transition-colors hover:bg-emerald-100"
                onClick={() => onChange(values.filter((item) => item !== tag))}
              >
                <X className="h-3.5 w-3.5" aria-hidden />
              </button>
            </li>
          ))}
        </ul>
      )}
    </FormField>
  );
}

export function RemoveButton({
  label,
  onClick,
  disabled,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-md text-slate-600 transition-colors hover:bg-red-50 hover:text-red-700 focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40"
    >
      <X className="h-4 w-4" aria-hidden />
    </button>
  );
}
