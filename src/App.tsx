import { useEffect, useMemo, useState } from "react";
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
  const [soundOn, setSoundOn] = useState(true);
  const [now, setNow] = useState(() => new Date());
  const serverTime = useMemo(() => formatServerTime(now), [now]);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    document.title = "The Kesey Signal // 2Advanced Field Station";
  }, []);

  return (
    <div className="signal-page">
      <div className="ambient-code code-a">998A</div>
      <div className="ambient-code code-b">887A</div>
      <div className="ambient-code code-c">.NET 44562</div>
      <div className="console-shell">
        <TopBar soundOn={soundOn} onToggleSound={() => setSoundOn((value) => !value)} />
        <div className="console-grid">
          <RightTerminal />
          <LeftConsole serverTime={serverTime} />
        </div>
        <BottomBar />
      </div>
    </div>
  );
}
