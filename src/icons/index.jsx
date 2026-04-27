const Icon = ({ children, size = 20, stroke = "currentColor" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={stroke}
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {children}
  </svg>
);

export const MicIcon = () => (
  <Icon>
    <path d="M12 1a4 4 0 0 1 4 4v6a4 4 0 0 1-8 0V5a4 4 0 0 1 4-4z" />
    <path d="M19 10a7 7 0 0 1-14 0" />
    <line x1="12" y1="19" x2="12" y2="23" />
    <line x1="8" y1="23" x2="16" y2="23" />
  </Icon>
);

export const MicOffIcon = () => (
  <Icon>
    <line x1="1" y1="1" x2="23" y2="23" />
    <path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6" />
    <path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23M12 19v4M8 23h8" />
  </Icon>
);

export const CameraIcon = () => (
  <Icon>
    <path d="M15 10l4.553-2.277A1 1 0 0 1 21 8.618v6.764a1 1 0 0 1-1.447.895L15 14" />
    <rect x="3" y="6" width="12" height="12" rx="2" />
  </Icon>
);

export const CameraOffIcon = () => (
  <Icon>
    <line x1="1" y1="1" x2="23" y2="23" />
    <path d="M21 21H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3m3-3h6l2 3h4a2 2 0 0 1 2 2v9.34m-7.72-2.06a4 4 0 1 1-5.56-5.56" />
  </Icon>
);

export const NotepadIcon = () => (
  <Icon>
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <path d="M7 8h10M7 12h10M7 16h6" />
  </Icon>
);

export const RecordIcon = ({ active }) => (
  <Icon>
    <circle cx="12" cy="12" r="8" />
    <circle
      cx="12"
      cy="12"
      r="3"
      fill={active ? "#ef4444" : "currentColor"}
      stroke={active ? "#ef4444" : "currentColor"}
    />
  </Icon>
);

export const PhoneOffIcon = () => (
  <Icon stroke="white">
    <path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45c.98.37 2.05.57 3.14.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C9.16 21 3 14.84 3 7a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.1.2 2.16.57 3.14a2 2 0 0 1-.45 2.11L7.35 13.5" />
    <line x1="3" y1="3" x2="21" y2="21" stroke="rgba(255,255,255,0.5)" />
  </Icon>
);

export const TrashIcon = () => (
  <Icon size={16}>
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14H6L5 6" />
    <path d="M10 11v6M14 11v6" />
    <path d="M9 6V4h6v2" />
  </Icon>
);

export const UndoIcon = () => (
  <Icon size={14}>
    <path d="M3 7v6h6" />
    <path d="M3.5 13A9 9 0 1 0 6 6.5" />
  </Icon>
);

export const RedoIcon = () => (
  <Icon size={14}>
    <path d="M21 7v6h-6" />
    <path d="M20.5 13A9 9 0 1 1 18 6.5" />
  </Icon>
);