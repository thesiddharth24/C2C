export default function CompilerTopBar({ darkMode, toggleDarkMode }) {
  return (
    <div
      style={{
        height: 64,
        background: "#0d1117",
        borderBottom: "1px solid #1f2937",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 24px",
        flexShrink: 0,
      }}
    >
      {/* Left — Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div
          style={{
            width: 42,
            height: 42,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #6366f1, #06b6d4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 20,
          }}
        >
          📈
        </div>
        <div>
          <div style={{ fontSize: 18, fontWeight: 700, color: "#f9fafb" }}>
            Code{" "}
            <span style={{ color: "#06b6d4" }}>to</span>{" "}
            Career
          </div>
          <div style={{ fontSize: 11, color: "#6b7280" }}>Online Compiler</div>
        </div>
      </div>

      {/* Right — Actions */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {/* Theme Toggle */}
        <button
          onClick={toggleDarkMode}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "#9ca3af",
            fontSize: 20,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 36,
            height: 36,
            borderRadius: 8,
            transition: "background 0.2s",
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = "#1f2937"}
          onMouseLeave={(e) => e.currentTarget.style.background = "none"}
          title="Toggle theme"
        >
          {darkMode ? "☀️" : "🌙"}
        </button>

        {/* Share */}
        <button
          style={{
            background: "none",
            border: "1px solid #374151",
            borderRadius: 8,
            padding: "8px 16px",
            color: "#f9fafb",
            fontSize: 14,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 6,
            transition: "border-color 0.2s",
          }}
          onMouseEnter={(e) => e.currentTarget.style.borderColor = "#6366f1"}
          onMouseLeave={(e) => e.currentTarget.style.borderColor = "#374151"}
        >
          <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path d="M8 6H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3" />
            <path d="M15 3h6v6" />
            <path d="M10 14L21 3" />
          </svg>
          Share
        </button>

        {/* Login */}
        <button
          style={{
            background: "none",
            border: "2px solid #6366f1",
            borderRadius: 8,
            padding: "8px 20px",
            color: "#6366f1",
            fontSize: 14,
            fontWeight: 600,
            cursor: "pointer",
            transition: "background 0.2s, color 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "#6366f1";
            e.currentTarget.style.color = "#fff";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "none";
            e.currentTarget.style.color = "#6366f1";
          }}
        >
          Login
        </button>
      </div>
    </div>
  );
}