import { motion } from "framer-motion";
import { Database, Disc3, FolderTree, LockKeyhole, Server } from "lucide-react";
import { navItems, readouts, sysRows, telemetryBlocks } from "../content";
import { HudPanel } from "./HudPanel";
import { NavRow } from "./NavRow";

type LeftConsoleProps = {
  serverTime: string;
};

const panelVariant = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0 }
};

export function LeftConsole({ serverTime }: LeftConsoleProps) {
  return (
    <motion.aside
      className="left-console"
      initial="hidden"
      animate="visible"
      variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
    >
      <motion.div variants={panelVariant}>
        <HudPanel eyebrow="CREDIBILITY LAYER" title="Verified Console">
          <div className="emblem-wrap">
            <div className="advanced-emblem">
              <span>2A</span>
              <i />
            </div>
            <div>
              <p className="mono-muted">DOSSIER CLOCK</p>
              <strong>{serverTime}</strong>
              <small>GMT // OPERATIONAL LOCK</small>
            </div>
          </div>
          <div className="readout-grid">
            {readouts.map((item) => (
              <div className="readout" key={item.label}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </HudPanel>
      </motion.div>

      <motion.div variants={panelVariant}>
        <HudPanel title="Navigate" className="navigation-panel">
          <nav>
            {navItems.map((item) => (
              <NavRow key={item.target} {...item} />
            ))}
          </nav>
        </HudPanel>
      </motion.div>

      <motion.div variants={panelVariant}>
        <HudPanel title="Signal Telemetry">
          <div className="telemetry-grid">
            {telemetryBlocks.map((block) => (
              <div className="telemetry-block" key={block.label}>
                <span>{block.label}</span>
                <strong>{block.value}</strong>
                <small>{block.meta}</small>
              </div>
            ))}
          </div>
          <div className="filesystem">
            <div><Server size={14} /> ROOT://KES-OS/DOSSIER</div>
            <div><FolderTree size={14} /> /ARCHIVE/R-07/KESey</div>
            <div><Database size={14} /> AGENTIC REFERENCE // RUV.NET</div>
          </div>
        </HudPanel>
      </motion.div>

      <motion.div variants={panelVariant}>
        <HudPanel title="Launch System" className="sys-panel">
          {sysRows.map((row) => (
            <div className="sys-row" key={row.label}>
              <LockKeyhole size={13} />
              <span>{row.label}</span>
              <b>{row.status}</b>
            </div>
          ))}
          <div className="disc-meter">
            <Disc3 size={16} />
            <span>887A // TRUST BUFFER</span>
          </div>
        </HudPanel>
      </motion.div>
    </motion.aside>
  );
}
