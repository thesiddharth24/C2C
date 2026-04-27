import { useState } from "react";
import CompilerTopBar from "./CompilerTopBar";
import EditorPanel from "./EditorPanel";
import IOPanel from "./IOPanel";
import LanguageSelector from "./LanguageSelector";
import LimitSelector from "./LimitSelector";
import useCompiler from "../../hooks/useCompiler";
import { TIME_LIMITS, MEMORY_LIMITS } from "../../constants/compiler";

export default function CompilerPage() {
  const [darkMode, setDarkMode] = useState(true);

  const {
    language,    changeLanguage,
    code,        setCode,
    input,       setInput,
    output,      setOutput,
    running,     runCode,
    timeLimit,   setTimeLimit,
    memoryLimit, setMemoryLimit,
  } = useCompiler();

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: "#0d1117",
        display: "flex",
        flexDirection: "column",
        fontFamily: "'DM Sans', sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Top Bar */}
      <CompilerTopBar
        darkMode={darkMode}
        toggleDarkMode={() => setDarkMode((p) => !p)}
      />

      {/* Controls Row */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          gap: 16,
          padding: "16px 24px",
          borderBottom: "1px solid #1f2937",
          flexShrink: 0,
          flexWrap: "wrap",
        }}
      >
        <LanguageSelector language={language} onChange={changeLanguage} />
        <LimitSelector
          label="Time Limit"
          icon="🕐"
          value={timeLimit}
          options={TIME_LIMITS}
          onChange={setTimeLimit}
        />
        <LimitSelector
          label="Memory Limit"
          icon="💾"
          value={memoryLimit}
          options={MEMORY_LIMITS}
          onChange={setMemoryLimit}
        />

        {/* Run Button */}
        <div style={{ flex: 1, display: "flex", justifyContent: "flex-end" }}>
          <button
            onClick={runCode}
            disabled={running}
            style={{
              background: running
                ? "#4f46e5"
                : "linear-gradient(135deg, #6366f1, #4f46e5)",
              border: "none",
              borderRadius: 10,
              padding: "12px 36px",
              color: "#fff",
              fontSize: 16,
              fontWeight: 700,
              cursor: running ? "not-allowed" : "pointer",
              display: "flex",
              alignItems: "center",
              gap: 10,
              boxShadow: "0 4px 20px rgba(99,102,241,0.4)",
              transition: "opacity 0.2s, transform 0.1s",
              opacity: running ? 0.8 : 1,
              minWidth: 140,
              justifyContent: "center",
            }}
            onMouseEnter={(e) => {
              if (!running) e.currentTarget.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            {running ? (
              <>
                <svg
                  width="16" height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                  style={{ animation: "spin 1s linear infinite" }}
                >
                  <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                </svg>
                Running...
              </>
            ) : (
              <>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                  <polygon points="5,3 19,12 5,21" />
                </svg>
                Run
              </>
            )}
          </button>
        </div>
      </div>

      {/* ── Editor + IO ── */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "row",
          gap: 16,
          padding: "16px 24px",
          minHeight: 0,
          overflow: "hidden",
          alignItems: "stretch",   // ← makes both columns same height
        }}
      >
        {/* Editor — 68% */}
        <div
          style={{
            flex: "0 0 63%",
            minWidth: 0,
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          <EditorPanel
            language={language}
            code={code}
            setCode={setCode}
          />
        </div>

        {/* IO Panel — remaining space */}
        <div
          style={{
            flex: 1,              // ← fills remaining 32%
            minWidth: 0,
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          <IOPanel
            input={input}
            setInput={setInput}
            output={output}
            setOutput={setOutput}
          />
        </div>
      </div>

      {/* Bottom Hint Bar */}
      <div
        style={{
          height: 40,
          background: "#111827",
          borderTop: "1px solid #1f2937",
          display: "flex",
          alignItems: "center",
          padding: "0 24px",
          gap: 10,
          flexShrink: 0,
        }}
      >
        <svg
          width="14" height="14"
          fill="none" viewBox="0 0 24 24"
          stroke="#6366f1" strokeWidth="2"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="M12 16v-4M12 8h.01" />
        </svg>
        <span style={{ fontSize: 13, color: "#6b7280" }}>
          Enter your code, provide input (if needed) and click Run to see the output.
        </span>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}