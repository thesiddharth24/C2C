export default function ToolbarButton({ icon, label, onClick, active = false, danger = false }) {
  return (
    <button
      onClick={onClick}
      style={{ background: "none", border: "none", cursor: "pointer" }}
      className="flex flex-col items-center gap-1.5 group"
    >
      <div
        style={{
          width: 52,
          height: 52,
          borderRadius: "50%",
          background: danger ? "#ef4444" : active ? "#2a3340" : "#1e2530",
          border: active && !danger ? "1px solid rgba(255,255,255,0.15)" : "1px solid transparent",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "background 0.2s",
          color: active ? "#f9fafb" : "#9ca3af",
        }}
      >
        {icon}
      </div>
      <span style={{ fontSize: 12, color: active ? "#f9fafb" : "#9ca3af" }}>
        {label}
      </span>
    </button>
  );
}