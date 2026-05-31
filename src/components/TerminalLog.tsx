import { useEffect, useMemo, useState } from "react";

type TerminalLogProps = {
  lines: string[];
};

const PAUSES: Record<string, number> = {
  "\n": 260,
  "/": 72,
  ":": 96,
  ".": 118,
  ",": 82,
  ">": 130
};

export function TerminalLog({ lines }: TerminalLogProps) {
  const fullText = useMemo(() => lines.join("\n"), [lines]);
  const [visibleText, setVisibleText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    setVisibleText("");
    setIsTyping(false);
    if (!fullText) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setVisibleText(fullText);
      return;
    }

    let index = 0;
    let timer = 0;

    const tick = () => {
      setIsTyping(true);
      index += 1;
      setVisibleText(fullText.slice(0, index));
      if (index < fullText.length) {
        const char = fullText[index - 1];
        const nextChar = fullText[index];
        const pause = PAUSES[char] ?? (nextChar === " " ? 34 : 24 + Math.random() * 34);
        timer = window.setTimeout(tick, pause);
      } else {
        timer = window.setTimeout(() => setIsTyping(false), 320);
      }
    };

    timer = window.setTimeout(tick, 220);
    return () => window.clearTimeout(timer);
  }, [fullText]);

  return (
    <pre className={isTyping ? "terminal-log is-typing" : "terminal-log"}>
      {visibleText}
      <span className="caret" />
    </pre>
  );
}
