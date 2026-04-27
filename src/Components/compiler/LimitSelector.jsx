import { useState } from "react";

export default function LimitSelector({ label , icon , value , options , onChange }) {

    const [ open, setOpen ] = useState(false);

    return (
        <div style={{position: "relative"}}>
            <div style={{ fontSize: 12, color: "#9ca3af", marginBottom: 6 }}>{label}</div>
            <button
                onClick={() => setOpen((o) => setOpen(!o))}
                style={{
                        width: 160,
                        background: "#1a1f2e",
                        border: "1px solid #2d3748",
                        borderRadius: 8,
                        padding: "10px 14px",
                        color: "#f9fafb",
                        fontSize: 14,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        cursor: "pointer",
                        gap: 8,
                }}
            >
                <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span>{icon}</span> {value}
                </span>
                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="#9ca3af" strokeWidth="2">
                <path d="M6 9l6 6 6-6" />
                </svg>
            </button>


            {open && (
                <div
                    style={{
                        position: "absolute",
                        top: "100%",
                        left: 0,
                        marginTop: 4,
                        width: 160,
                        background: "#1a1f2e",
                        border: "1px solid #2d3748",
                        borderRadius: 8,
                        zIndex: 50,
                        overflow: "hidden",
                    }}
                >
                    {options.map((opt) => (
                        <button
                            key={opt}
                            onClick={() => {
                                onChange(opt);
                                setOpen(false);
                            }}
                            style={{
                                width: "100%",
                                padding: "10px 14px",
                                background: opt === value ? "#2d3748" : "none",
                                border: "none",
                                color: "#f9fafb",
                                fontSize: 14,
                                textAlign: "left",
                                cursor: "pointer",
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.background = "#2d3748"}
                            onMouseLeave={(e) => e.currentTarget.style.background = opt === value ? "#2d3748" : "none"}
                        >
                            {opt}
                        </button>
                    ))}
                </div>
                )}
        </div>
    );
}