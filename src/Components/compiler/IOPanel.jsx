export default function IOPanel({ input, setInput, output, setOutput }) {
  const copy = (text) => navigator.clipboard.writeText(text);

  const PanelHeader = ({ title, onClear, onCopy }) => (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 10,
        flexShrink: 0,
      }}
    >
      <span style={{ color: "#f9fafb", fontSize: 15, fontWeight: 600 }}>
        {title}
      </span>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <button
          onClick={onClear}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "#6366f1",
            fontSize: 13,
            fontWeight: 500,
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#818cf8")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#6366f1")}
        >
          Clear
        </button>
        <button
          onClick={onCopy}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "#6b7280",
            display: "flex",
            alignItems: "center",
          }}
          title="Copy"
        >
          <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <rect x="9" y="9" width="13" height="13" rx="2" />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </svg>
        </button>
      </div>
    </div>
  );

  const TextArea = ({ value, onChange, placeholder, readOnly = false }) => (
    <div
      style={{
        flex: 1,
        background: "#111827",
        borderRadius: 8,
        overflow: "hidden",
        display: "flex",
        minHeight: 0,            // ← critical
      }}
    >
      {/* Line numbers */}
      <div
        style={{
          padding: "12px 10px",
          background: "#0d1117",
          borderRight: "1px solid #1f2937",
          color: "#4b5563",
          fontSize: 13,
          fontFamily: "monospace",
          lineHeight: 1.6,
          userSelect: "none",
          minWidth: 36,
          textAlign: "right",
          overflowY: "hidden",
        }}
      >
        {(value || " ").split("\n").map((_, i) => (
          <div key={i}>{i + 1}</div>
        ))}
      </div>

      {/* Content */}
      {readOnly ? (
        <pre
          style={{
            flex: 1,
            margin: 0,
            padding: "12px 14px",
            color: value?.trim() ? "#22c55e" : "#6b7280",
            fontSize: 13,
            fontFamily: "monospace",
            lineHeight: 1.6,
            overflowY: "auto",
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
          }}
        >
          {value || placeholder}
        </pre>
      ) : (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          style={{
            flex: 1,
            background: "none",
            border: "none",
            outline: "none",
            padding: "12px 14px",
            color: "#d1d5db",
            fontSize: 13,
            fontFamily: "monospace",
            lineHeight: 1.6,
            resize: "none",
            overflowY: "auto",
          }}
        />
      )}
    </div>
  );

  return (
    <div
      style={{
        width: "100%",           // ← was 320px fixed, now fills container
        height: "100%",          // ← fills full height of parent
        display: "flex",
        flexDirection: "column",
        gap: 14,
        minHeight: 0,            // ← allows flex shrink
      }}
    >
      {/* Input Panel */}
      <div
        style={{
          flex: 1,               // ← each panel takes equal height
          background: "#1a1f2e",
          border: "1px solid #1f2937",
          borderRadius: 12,
          padding: 16,
          display: "flex",
          flexDirection: "column",
          minHeight: 0,
          overflow: "hidden",
        }}
      >
        <PanelHeader
          title="Input"
          onClear={() => setInput("")}
          onCopy={() => copy(input)}
        />
        <TextArea
          value={input}
          onChange={setInput}
          placeholder="Enter input here..."
        />
      </div>

      {/* Output Panel */}
      <div
        style={{
          flex: 1,               // ← each panel takes equal height
          background: "#1a1f2e",
          border: "1px solid #1f2937",
          borderRadius: 12,
          padding: 16,
          display: "flex",
          flexDirection: "column",
          minHeight: 0,
          overflow: "hidden",
        }}
      >
        <PanelHeader
          title="Output"
          onClear={() => setOutput("")}
          onCopy={() => copy(output)}
        />
        <TextArea
          value={output}
          placeholder="Output will appear here..."
          readOnly
        />
      </div>
    </div>
  );
}