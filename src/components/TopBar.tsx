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
        <span>2ADVANCED.STUDIOS // FIELD-STATION 02</span>
      </div>
      <div className="chrome-center">DOSSIER R-07 // ESTABLISHED 1999.05</div>
      <button className="sound-toggle" type="button" onClick={onToggleSound} aria-pressed={soundOn}>
        <RadioTower size={14} />
        <span className={soundOn ? "sound-dot is-on" : "sound-dot"} />
        SOUND :: {soundOn ? "ON" : "OFF"}
      </button>
    </header>
  );
}
