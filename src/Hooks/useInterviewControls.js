import { useState } from 'react';

export default function useInterviewControls() {
    const [notepadOpen, setNotepadOpen] = useState(false);
    const [muted, setMuted] = useState(false);
    const [cameraOff, setCameraOff] = useState(false);
    const [recording, setRecording] = useState(false);


    return {
        notepadOpen, toggleNotepad: () => setNotepadOpen((prev) => !prev),
        muted, toggleMute: () => setMuted((prev) => !prev),
        cameraOff, toggleCamera: () => setCameraOff((prev) => !prev),
        recording, toggleRecording: () => setRecording((prev) => !prev),
    };

}