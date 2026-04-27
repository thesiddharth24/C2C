export default function StatusBar({ language, line = 1, col = 1 }) {
  return (
    <div
      style={{
        height: 36,
        background: "#111827",
        borderTop: "1px solid #1f2937",
        display: "flex",
        alignItems: "center",
        padding: "0 16px",
        gap: 20,
        flexShrink: 0,
      }}
    >
      {[
        `Ln ${line}, Col ${col}`,
        "Spaces: 4",
        language.label,
      ].map((item, i) => (
        <span
          key={i}
          style={{
            fontSize: 12,
            color: "#6b7280",
            borderRight: i < 2 ? "1px solid #1f2937" : "none",
            paddingRight: i < 2 ? 20 : 0,
          }}
        >
          {item}
        </span>
      ))}

      {/* Auto dot — pushed to right */}
      <div style={{ flex: 1 }} />
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <div style={{ width: 8, height: 8, background: "#22c55e", borderRadius: "50%" }} />
        <span style={{ fontSize: 12, color: "#6b7280" }}>Auto</span>
      </div>
    </div>
  );
}