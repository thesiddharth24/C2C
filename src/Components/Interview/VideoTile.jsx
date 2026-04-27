import { CameraOffIcon } from "../../icons";

export default function VideoTile({ label, imgSrc, cameraOff = false }) {
  return (
    <div
      style={{
        flex: 1,
        position: "relative",
        borderRadius: 12,
        overflow: "hidden",
        background: "#1a2235",
        minHeight: 0,
      }}
    >
      {cameraOff ? (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#111827",
            color: "#4b5563",
            flexDirection: "column",
            gap: 8,
          }}
        >
          <CameraOffIcon />
          <span style={{ fontSize: 13 }}>Camera Off</span>
        </div>
      ) : (
        <img
          src={imgSrc}
          alt={label}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      )}

      {/* Gradient overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, transparent 60%, rgba(0,0,0,0.5) 100%)",
          borderRadius: 12,
        }}
      />

      {/* Label badge */}
      <div
        style={{
          position: "absolute",
          top: 14,
          left: 14,
          background: "rgba(0,0,0,0.5)",
          backdropFilter: "blur(6px)",
          border: "1px solid rgba(255,255,255,0.08)",
          color: "#e5e7eb",
          fontSize: 12,
          fontWeight: 500,
          padding: "4px 10px",
          borderRadius: 6,
        }}
      >
        {label}
      </div>
    </div>
  );
}