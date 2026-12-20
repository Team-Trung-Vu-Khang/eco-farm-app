interface LexicalNode {
  type?: string;
  text?: string;
  children?: LexicalNode[];
}

function nodeToText(node: LexicalNode): string {
  if (node.text) return node.text;
  if (node.type === "linebreak") return "\n";
  const isContainer = node.type === "root" || node.type === "list";
  return (node.children ?? []).map(nodeToText).join(isContainer ? "\n" : "");
}

/** Lấy chữ thuần từ giá trị của trình soạn thảo để hiển thị tóm tắt. */
export function lexicalToText(value: unknown): string {
  if (typeof value === "string") return value.trim();
  if (value && typeof value === "object" && "root" in value) {
    return nodeToText(value.root as LexicalNode).trim();
  }
  return "";
}
