import { motion } from "framer-motion";
import { buyButtons, ctaLinks, heroCopy, signOff, systemFiles, terminalIntro } from "../content";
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
        <span>TTY/0 :: FIELD-STATION 02</span>
        <span>SESSION D2F715A5</span>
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
        </div>
      </motion.section>

      <motion.section className="buy-stack" aria-label="Purchase options" variants={reveal}>
        {buyButtons.map((button) => (
          <BuyButton key={button} label={button} />
        ))}
      </motion.section>

      <motion.section className="media-section" id="media" variants={reveal}>
        <div className="media-strip">
          <span>MEDIA ANALYSIS</span>
          <b>TRAILER FEED // SOURCE VERIFIED</b>
          <small>998A / 88721 / WAVEFORM LOCKED</small>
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
