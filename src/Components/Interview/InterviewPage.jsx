import useInterviewControls from "../../hooks/useInterviewControls";
import TopBar from "./TopBar";
import VideoTile from "./VideoTile";
import Notepad from "./Notepad";
import BottomToolbar from "./BottomToolbar";
import { INTERVIEWER_IMG, CANDIDATE_IMG } from "../../constants/interview";

export default function InterviewPage() {
  const {
    notepadOpen, toggleNotepad,
    muted,       toggleMute,
    cameraOff,   toggleCamera,
    recording,   toggleRecord,
  } = useInterviewControls();

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; }
        body { margin: 0; }

        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-10px); }
          to   { opacity: 1; transform: translateX(0); }
        }

        @keyframes pulseDot {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.4; }
        }

        [contenteditable]:empty:before {
          content: attr(data-placeholder);
          color: #4b5563;
          pointer-events: none;
        }
      `}</style>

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
        <TopBar />

        {/* Main Content */}
        <div
          style={{
            flex: 1,
            display: "flex",
            overflow: "hidden",
            padding: 16,
            gap: 14,
            minHeight: 0,
          }}
        >
          {/* Notepad — shown only when open */}
          {notepadOpen && <Notepad />}

          {/* Videos — side by side when notepad closed */}
          {!notepadOpen && (
            <div
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "row",
                gap: 14,
                minHeight: 0,
              }}
            >
              <VideoTile
                label="Interviewer (AI)"
                imgSrc={INTERVIEWER_IMG}
              />
              <VideoTile
                label="You (Candidate)"
                imgSrc={CANDIDATE_IMG}
                cameraOff={cameraOff}
                isLive={!cameraOff}
              />
            </div>
          )}

          {/* Videos — stacked when notepad open */}
          {/* Stacked — notepad open */}
          {notepadOpen && (
            <div
              style={{
                flex: "0 0 48%",
                display: "flex",
                flexDirection: "column",
                gap: 14,
                minHeight: 0,
                overflow: "hidden",      // ← ADD
              }}
            >
              <div style={{ flex: 1, minHeight: 0, position: "relative" }}>   {/* ← WRAP each tile */}
                <VideoTile
                  label="You (Candidate)"
                  imgSrc={CANDIDATE_IMG}
                  cameraOff={cameraOff}
                  isLive={!cameraOff}
                />
              </div>
              <div style={{ flex: 1, minHeight: 0, position: "relative" }}>   {/* ← WRAP each tile */}
                <VideoTile
                  label="Interviewer (AI)"
                  imgSrc={INTERVIEWER_IMG}
                />
              </div>
            </div>
          )}
        </div>

        {/* Bottom Toolbar */}
        <BottomToolbar
          notepadOpen={notepadOpen} toggleNotepad={toggleNotepad}
          muted={muted}             toggleMute={toggleMute}
          cameraOff={cameraOff}     toggleCamera={toggleCamera}
          recording={recording}     toggleRecord={toggleRecord}
        />
      </div>
    </>
  );
}