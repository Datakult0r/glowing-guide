import { motion } from "framer-motion";
import {
  buyButtons,
  ctaLinks,
  heroCopy,
  intelligenceRows,
  proofPoints,
  signOff,
  systemFiles,
  terminalIntro
} from "../content";
import { BookCover } from "./BookCover";
import { BuyButton } from "./BuyButton";
import { CornerMarks } from "./CornerMarks";
import { SystemFileCard } from "./SystemFileCard";
import { TerminalLog } from "./TerminalLog";

const reveal = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0 }
};

export function RightTerminal() {
  return (
    <motion.main
      className="right-terminal"
      initial="hidden"
      animate="visible"
      variants={{ visible: { transition: { staggerChildren: 0.06, delayChildren: 0.12 } } }}
    >
      <CornerMarks />
      <motion.header className="terminal-header" variants={reveal}>
        <span>TTY/0 :: KES-OS DOSSIER</span>
        <span>SESSION RUV-FUSION-V1</span>
      </motion.header>

      <motion.div variants={reveal}>
        <TerminalLog lines={terminalIntro} />
      </motion.div>

      <motion.section className="hero-section" id="synopsis" variants={reveal}>
        <BookCover />
        <div className="hero-copy">
          <p className="hero-eyebrow">&lt;{heroCopy.eyebrow}&gt;</p>
          <h1>{heroCopy.title}</h1>
          <p className="byline">{heroCopy.byline}</p>
          <h2>{heroCopy.subhead}</h2>
          <p>{heroCopy.paragraph}</p>
          <ul className="proof-list" aria-label="Credibility points">
            {proofPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
      </motion.section>

      <motion.section className="intel-section" id="intel" variants={reveal}>
        <div>
          <p className="hero-eyebrow">&lt;Signal intelligence&gt;</p>
          <h2>Professional launch system with terminal-grade texture.</h2>
        </div>
        <div className="intel-grid">
          {intelligenceRows.map((row) => (
            <article className="intel-card" key={row.label}>
              <span>{row.label}</span>
              <strong>{row.value}</strong>
              <p>{row.detail}</p>
            </article>
          ))}
        </div>
      </motion.section>

      <motion.section className="buy-stack" aria-label="Purchase options" variants={reveal}>
        {buyButtons.map((button) => (
          <BuyButton key={button} label={button} />
        ))}
      </motion.section>

      <motion.section className="media-section" variants={reveal}>
        <div className="media-strip">
          <span>SIGNAL INTELLIGENCE</span>
          <b>TRAILER FEED // SOURCE VERIFIED</b>
          <small>RUV / 2ADV / FWA // WAVEFORM LOCKED</small>
        </div>
      </motion.section>

      <motion.section className="system-files" variants={reveal}>
        {systemFiles.map((file) => (
          <SystemFileCard key={file.id} {...file} />
        ))}
      </motion.section>

      <motion.section className="cta-section" variants={reveal}>
        <p>&gt; ACQUIRE THE DOSSIER</p>
        <div>
          {ctaLinks.map((link) => (
            <a href="#" key={link}>{link}</a>
          ))}
        </div>
      </motion.section>

      <motion.pre className="terminal-log sign-off" variants={reveal}>
        {signOff.join("\n")}
        <span className="caret" />
      </motion.pre>
    </motion.main>
  );
}
