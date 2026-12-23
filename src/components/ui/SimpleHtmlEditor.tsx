import { useEffect, useRef } from "react";
import { Bold, Italic, Underline, List, ListOrdered, Heading3, RemoveFormatting } from "lucide-react";

interface SimpleHtmlEditorProps {
  value: string;
  onChange: (event: { target: { value: string } }) => void;
  placeholder?: string;
  minHeight?: string;
}

/** Lightweight zero-dependency rich text editor backed by contentEditable. */
export default function SimpleHtmlEditor({
  value,
  onChange,
  placeholder = "Write formatted content...",
  minHeight = "160px",
}: SimpleHtmlEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = editorRef.current;
    if (!el) return;
    if (el.innerHTML !== (value || "")) {
      el.innerHTML = value || "";
    }
  }, [value]);

  const emitChange = () => {
    const html = editorRef.current?.innerHTML ?? "";
    onChange({ target: { value: html === "<br>" ? "" : html } });
  };

  const exec = (command: string, commandValue?: string) => {
    editorRef.current?.focus();
    document.execCommand(command, false, commandValue);
    emitChange();
  };

  const toolbarActions = [
    { label: "Bold", icon: Bold, onClick: () => exec("bold") },
    { label: "Italic", icon: Italic, onClick: () => exec("italic") },
    { label: "Underline", icon: Underline, onClick: () => exec("underline") },
    { label: "Heading", icon: Heading3, onClick: () => exec("formatBlock", "<h3>") },
    { label: "Bullet List", icon: List, onClick: () => exec("insertUnorderedList") },
    { label: "Numbered List", icon: ListOrdered, onClick: () => exec("insertOrderedList") },
    { label: "Clear Formatting", icon: RemoveFormatting, onClick: () => exec("removeFormat") },
  ];

  return (
    <div className="bg-[#0a0a1a] border border-white/10 rounded-xl overflow-hidden flex flex-col focus-within:border-[#7FB706] transition-colors">
      <div className="flex flex-wrap items-center gap-1 px-2.5 py-2 bg-white/5 border-b border-white/10">
        {toolbarActions.map(({ label, icon: Icon, onClick }) => (
          <button
            key={label}
            type="button"
            title={label}
            aria-label={label}
            onMouseDown={(e) => e.preventDefault()}
            onClick={onClick}
            className="min-w-[34px] min-h-[34px] flex items-center justify-center rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            <Icon className="w-4 h-4" />
          </button>
        ))}
      </div>
      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        onInput={emitChange}
        data-placeholder={placeholder}
        style={{ minHeight }}
        className="px-4 py-3 text-sm text-white outline-none overflow-y-auto resize-y max-h-[600px] leading-relaxed [&:empty:before]:content-[attr(data-placeholder)] [&:empty:before]:text-gray-500 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-white [&_h3]:mt-2"
      />
    </div>
  );
}
