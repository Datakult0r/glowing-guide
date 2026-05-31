import { RadioTower } from "lucide-react";

type TopBarProps = {
  soundOn: boolean;
  onToggleSound: () => void;
};

export function TopBar({ soundOn, onToggleSound }: TopBarProps) {
  return (
    <header className="chrome-bar top-bar">
      <div className="brand-lockup">
        <span className="mini-emblem">2A</span>
        <span>KES-OS // AGENTIC DOSSIER</span>
      </div>
      <div className="chrome-center">RUV-FUSION V1 // 1999 WEB TRACE</div>
      <button
        className="sound-toggle"
        type="button"
        onClick={onToggleSound}
        aria-label={soundOn ? "Disable ambient signal audio" : "Enable ambient signal audio"}
        aria-pressed={soundOn}
      >
        <RadioTower size={14} />
        <span className={soundOn ? "sound-dot is-on" : "sound-dot"} />
        SIGNAL :: {soundOn ? "LIVE" : "MUTE"}
      </button>
    </header>
  );
}
