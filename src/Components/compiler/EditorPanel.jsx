import { useState } from "react";
import Editor from "@monaco-editor/react";
import FileTab from "./FileTab";
import StatusBar from "./StatusBar";

export default function EditorPanel({ language, code, setCode }) {
  const [line,       setLine]       = useState(1);
  const [col,        setCol]        = useState(1);
  const [fullscreen, setFullscreen] = useState(false);

  const getMonacoLanguage = (id) => {
    const map = {
      python:     "python",
      javascript: "javascript",
      cpp:        "cpp",
      c:          "c",
      java:       "java",
    };
    return map[id] || "plaintext";
  };

  return (
    <div
      style={{
        flex: 1,
        background: "#1a1f2e",
        border: "1px solid #1f2937",
        borderRadius: fullscreen ? 0 : 12,
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        minWidth: 0,
        ...(fullscreen && {
          position: "fixed",
          inset: 0,
          zIndex: 100,
        }),
      }}
    >
      {/* ── Tab Bar ── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "#111827",
          borderBottom: "1px solid #1f2937",
          padding: "0 8px",
          flexShrink: 0,
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <FileTab fileName={language.fileName} onClose={() => {}} />

          {/* + New Tab
          <button
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#6b7280",
              fontSize: 20,
              padding: "0 12px",
              lineHeight: 1,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#f9fafb")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#6b7280")}
          >
            +
          </button> */}
        </div>

        {/* Fullscreen toggle */}
        <button
          onClick={() => setFullscreen((p) => !p)}
          title={fullscreen ? "Exit fullscreen" : "Fullscreen"}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "#6b7280",
            padding: 6,
            display: "flex",
            alignItems: "center",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#f9fafb")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#6b7280")}
        >
          {fullscreen ? (
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3" />
            </svg>
          ) : (
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
            </svg>
          )}
        </button>
      </div>

      {/* ── Monaco Editor ── */}
      <div style={{ flex: 1, minHeight: 0 }}>
        <Editor
          height="100%"
          language={getMonacoLanguage(language.id)}
          value={code}
          onChange={(val) => setCode(val || "")}
          theme="vs-dark"
          options={{
            fontSize: 14,
            fontFamily: "'Fira Code', 'Cascadia Code', 'Consolas', monospace",
            fontLigatures: true,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            lineNumbers: "on",
            lineNumbersMinChars: 3,
            renderLineHighlight: "line",
            tabSize: 4,
            automaticLayout: true,
            padding: { top: 16, bottom: 16 },
            smoothScrolling: true,
            cursorBlinking: "smooth",
            cursorSmoothCaretAnimation: "on",
            bracketPairColorization: { enabled: true },
            formatOnPaste: true,
            formatOnType: true,
            wordWrap: "on",
            suggest: { showKeywords: true },
            quickSuggestions: true,
            scrollbar: {
              verticalScrollbarSize: 6,
              horizontalScrollbarSize: 6,
            },
          }}
          onMount={(editor, monaco) => {
            // Track cursor position
            editor.onDidChangeCursorPosition(() => {
              const pos = editor.getPosition();
              if (pos) {
                setLine(pos.lineNumber);
                setCol(pos.column);
              }
            });

            // Define a custom dark theme
            monaco.editor.defineTheme("interview-dark", {
              base: "vs-dark",
              inherit: true,
              rules: [
                { token: "comment",  foreground: "6b7280", fontStyle: "italic" },
                { token: "keyword",  foreground: "c084fc" },
                { token: "string",   foreground: "86efac" },
                { token: "number",   foreground: "fb923c" },
                { token: "function", foreground: "60a5fa" },
              ],
              colors: {
                "editor.background":           "#1a1f2e",
                "editor.lineHighlightBackground": "#ffffff0a",
                "editorLineNumber.foreground":  "#4b5563",
                "editorLineNumber.activeForeground": "#9ca3af",
                "editor.selectionBackground":  "#6366f140",
                "editorCursor.foreground":     "#6366f1",
                "editor.findMatchBackground":  "#6366f150",
              },
            });

            monaco.editor.setTheme("interview-dark");
          }}
        />
      </div>

      {/* ── Status Bar ── */}
      <StatusBar language={language} line={line} col={col} />
    </div>
  );
}