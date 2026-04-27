import useTimer from "../../hooks/useTimer";

export default function TopBar() {
  const { formatted } = useTimer();

  return (
    <div
      style={{
        height: 56,
        background: "#111827",
        borderBottom: "1px solid #1f2937",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 20px",
        flexShrink: 0,
      }}
    >
      {/* Left — Logo + Status */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div
          style={{
            width: 32,
            height: 32,
            background: "#1e2530",
            border: "1px solid #374151",
            borderRadius: 8,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24">
            <path
              d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
              stroke="#60a5fa"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <div
            style={{
              width: 8,
              height: 8,
              background: "#22c55e",
              borderRadius: "50%",
              animation: "pulseDot 2s infinite",
            }}
          />
          <span style={{ color: "#9ca3af", fontSize: 13, fontWeight: 500 }}>
            Interview in Progress
          </span>
        </div>
      </div>

      {/* Center — Title */}
      <span
        style={{
          color: "#f9fafb",
          fontSize: 15,
          fontWeight: 600,
          letterSpacing: 0.3,
        }}
      >
        AI Interview
      </span>

      {/* Right — Timer + Record dot */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span
          style={{
            color: "#f9fafb",
            fontSize: 14,
            fontWeight: 500,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {formatted()}
        </span>
        <div
          style={{
            width: 12,
            height: 12,
            background: "#ef4444",
            borderRadius: "50%",
          }}
        />
      </div>
    </div>
  );
}