import { useRef } from "react";
import { TrashIcon, UndoIcon, RedoIcon } from "../../icons";

export default function Notepad() {
  const editorRef = useRef(null);

  const execCmd = (cmd) => {
    editorRef.current?.focus();
    document.execCommand(cmd, false, null);
  };

  const clearNotes = () => {
    if (editorRef.current) editorRef.current.innerHTML = "";
  };

  return (
    <div
      style={{
        flex: "0 0 48%",
        background: "#111827",
        border: "1px solid #1f2937",
        borderRadius: 14,
        padding: 16,
        display: "flex",
        flexDirection: "column",
        gap: 12,
        animation: "slideIn 0.25s ease-out",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "2px solid #3b82f6",
          paddingBottom: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="#9ca3af" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="3" />
            <path d="M7 8h10M7 12h10M7 16h6" />
          </svg>
          <span style={{ color: "#f9fafb", fontSize: 14, fontWeight: 600 }}>
            Notepad
          </span>
        </div>
        <button
          onClick={clearNotes}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "#6b7280",
            padding: 4,
            borderRadius: 6,
            display: "flex",
            alignItems: "center",
          }}
          title="Clear notes"
        >
          <TrashIcon />
        </button>
      </div>

      {/* Rich Text Toolbar */}
      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
        {/* Bold, Italic, Underline */}
        {[
          { cmd: "bold",      label: <b style={{ fontSize: 13 }}>B</b> },
          { cmd: "italic",    label: <i style={{ fontSize: 13 }}>I</i> },
          { cmd: "underline", label: <u style={{ fontSize: 13 }}>U</u> },
        ].map(({ cmd, label }) => (
          <button
            key={cmd}
            onClick={() => execCmd(cmd)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#9ca3af",
              padding: "3px 7px",
              borderRadius: 4,
              transition: "background 0.15s, color 0.15s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#2a3340";
              e.currentTarget.style.color = "#f9fafb";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "none";
              e.currentTarget.style.color = "#9ca3af";
            }}
          >
            {label}
          </button>
        ))}

        {/* Divider */}
        <div style={{ width: 1, height: 18, background: "#374151", margin: "0 4px" }} />

        {/* Lists */}
        {[
          { cmd: "insertUnorderedList", label: "• —" },
          { cmd: "insertOrderedList",   label: "1. —" },
        ].map(({ cmd, label }) => (
          <button
            key={cmd}
            onClick={() => execCmd(cmd)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#9ca3af",
              padding: "3px 7px",
              borderRadius: 4,
              fontSize: 11,
              fontWeight: 600,
              transition: "background 0.15s, color 0.15s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#2a3340";
              e.currentTarget.style.color = "#f9fafb";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "none";
              e.currentTarget.style.color = "#9ca3af";
            }}
          >
            {label}
          </button>
        ))}

        <div style={{ flex: 1 }} />

        {/* Undo / Redo */}
        {[
          { cmd: "undo", icon: <UndoIcon /> },
          { cmd: "redo", icon: <RedoIcon /> },
        ].map(({ cmd, icon }) => (
          <button
            key={cmd}
            onClick={() => document.execCommand(cmd)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#9ca3af",
              padding: "3px 6px",
              borderRadius: 4,
              display: "flex",
              alignItems: "center",
              transition: "background 0.15s, color 0.15s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#2a3340";
              e.currentTarget.style.color = "#f9fafb";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "none";
              e.currentTarget.style.color = "#9ca3af";
            }}
          >
            {icon}
          </button>
        ))}
      </div>

      {/* Editable Area */}
      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        data-placeholder="Take notes here..."
        style={{
          flex: 1,
          color: "#d1d5db",
          fontSize: 14,
          lineHeight: 1.7,
          outline: "none",
          overflowY: "auto",
          position: "relative",
          fontFamily: "inherit",
        }}
      />
    </div>
  );
}