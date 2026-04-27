import ToolbarButton from "./ToolbarButton";
import {
  NotepadIcon,
  MicIcon,
  MicOffIcon,
  CameraIcon,
  CameraOffIcon,
  PhoneOffIcon,
  RecordIcon,
} from "../../icons";

export default function BottomToolbar({
  notepadOpen,
  toggleNotepad,
  muted,
  toggleMute,
  cameraOff,
  toggleCamera,
  recording,
  toggleRecord,
}) {
  const endInterview = () => {
    if (window.confirm("Are you sure you want to end the interview?")) {
      alert("Interview ended. Thank you!");
    }
  };

  return (
    <div
      style={{
        height: 90,
        background: "#111827",
        borderTop: "1px solid #1f2937",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 28,
        flexShrink: 0,
      }}
    >
      <ToolbarButton
        icon={<NotepadIcon />}
        label="Notepad"
        onClick={toggleNotepad}
        active={notepadOpen}
      />

      <ToolbarButton
        icon={muted ? <MicOffIcon /> : <MicIcon />}
        label={muted ? "Unmute" : "Mute"}
        onClick={toggleMute}
        active={muted}
      />

      <ToolbarButton
        icon={cameraOff ? <CameraOffIcon /> : <CameraIcon />}
        label={cameraOff ? "Start Cam" : "Camera"}
        onClick={toggleCamera}
        active={cameraOff}
      />

      <ToolbarButton
        icon={<PhoneOffIcon />}
        label="End Interview"
        onClick={endInterview}
        danger
      />

      <ToolbarButton
        icon={<RecordIcon active={recording} />}
        label="Record"
        onClick={toggleRecord}
        active={recording}
      />
    </div>
  );
}