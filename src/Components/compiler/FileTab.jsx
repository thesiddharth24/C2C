export default function FileTab({ fileName, onClose }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: "8px 16px",
        background: "#1a1f2e",
        borderBottom: "2px solid #6366f1",
        borderRadius: "8px 8px 0 0",
        color: "#f9fafb",
        fontSize: 13,
        fontWeight: 500,
        cursor: "pointer",
        userSelect: "none",
      }}
    >
      {/* File icon */}
      <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="#9ca3af" strokeWidth="2">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6" />
      </svg>

      {fileName}

      {/* Close */}
      <button
        onClick={onClose}
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          color: "#6b7280",
          fontSize: 14,
          padding: "0 2px",
          lineHeight: 1,
          display: "flex",
          alignItems: "center",
        }}
        onMouseEnter={(e) => e.currentTarget.style.color = "#f9fafb"}
        onMouseLeave={(e) => e.currentTarget.style.color = "#6b7280"}
      >
        ×
      </button>
    </div>
  );
}