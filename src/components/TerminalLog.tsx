import { useEffect, useMemo, useState } from "react";

type TerminalLogProps = {
  lines: string[];
};

export function TerminalLog({ lines }: TerminalLogProps) {
  const fullText = useMemo(() => lines.join("\n"), [lines]);
  const [visibleText, setVisibleText] = useState("");

  useEffect(() => {
    setVisibleText("");
    if (!fullText) return;

    let index = 0;
    let timer = 0;

    const tick = () => {
      index += 1;
      setVisibleText(fullText.slice(0, index));
      if (index < fullText.length) {
        const char = fullText[index - 1];
        timer = window.setTimeout(tick, char === "\n" ? 180 : 38 + Math.random() * 22);
      }
    };

    timer = window.setTimeout(tick, 180);
    return () => window.clearTimeout(timer);
  }, [fullText]);

  return (
    <pre className="terminal-log">
      {visibleText}
      <span className="caret" />
    </pre>
  );
}
