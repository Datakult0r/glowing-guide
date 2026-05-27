import type { ReactNode } from "react";
import { CornerMarks } from "./CornerMarks";

type HudPanelProps = {
  title?: string;
  eyebrow?: string;
  className?: string;
  children: ReactNode;
};

export function HudPanel({ title, eyebrow, className = "", children }: HudPanelProps) {
  return (
    <section className={`hud-panel ${className}`}>
      <CornerMarks />
      {(eyebrow || title) && (
        <header className="panel-heading">
          {eyebrow && <span>{eyebrow}</span>}
          {title && <h2>{title}</h2>}
        </header>
      )}
      {children}
    </section>
  );
}
