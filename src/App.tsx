import { useEffect, useMemo, useRef, useState } from "react";
import { BottomBar } from "./components/BottomBar";
import { LeftConsole } from "./components/LeftConsole";
import { RightTerminal } from "./components/RightTerminal";
import { TopBar } from "./components/TopBar";

function formatServerTime(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    timeZoneName: "short"
  }).format(date);
}

export default function App() {
  const [soundOn, setSoundOn] = useState(false);
  const [now, setNow] = useState(() => new Date());
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [audioAvailable, setAudioAvailable] = useState(true);
  const serverTime = useMemo(() => formatServerTime(now), [now]);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    document.title = "The Kesey Signal // rUv Fusion Dossier";
  }, []);

  useEffect(() => {
    if (!soundOn || !audioAvailable) {
      audioRef.current?.pause();
      return;
    }

    if (!audioRef.current) {
      const audio = new Audio("/ambient.mp3");
      audio.loop = true;
      audio.volume = 0.22;
      audio.preload = "auto";
      audio.addEventListener("error", () => {
        setAudioAvailable(false);
        setSoundOn(false);
      });
      audioRef.current = audio;
    }

    audioRef.current.play().catch(() => {
      setSoundOn(false);
    });
  }, [audioAvailable, soundOn]);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, []);

  return (
    <div className="signal-page">
      <div className="ambient-code code-a">998A</div>
      <div className="ambient-code code-b">887A</div>
      <div className="ambient-code code-c">AGENTIC // DOSSIER</div>
      <div className="console-shell">
        <TopBar
          soundOn={soundOn}
          onToggleSound={() => setSoundOn((value) => (audioAvailable ? !value : false))}
        />
        <div className="console-grid">
          <RightTerminal />
          <LeftConsole serverTime={serverTime} />
        </div>
        <BottomBar />
      </div>
    </div>
  );
}
