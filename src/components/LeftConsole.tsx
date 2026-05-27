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
        <HudPanel eyebrow="2ADVANCED SERVER ACCESS" title="BACKEND ADMIN">
          <div className="emblem-wrap">
            <div className="advanced-emblem">
              <span>2A</span>
              <i />
            </div>
            <div>
              <p className="mono-muted">SYSTEM / ARRAY</p>
              <strong>{serverTime}</strong>
              <small>SERVER TIME // GMT LOCK</small>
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
        <HudPanel title="NAVIGATE" className="navigation-panel">
          <nav>
            {navItems.map((item) => (
              <NavRow key={item.target} {...item} />
            ))}
          </nav>
        </HudPanel>
      </motion.div>

      <motion.div variants={panelVariant}>
        <HudPanel title="TELEMETRY">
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
            <div><Server size={14} /> ROOT://FIELD-STATION</div>
            <div><FolderTree size={14} /> /DOSSIER/R-07/KESey</div>
            <div><Database size={14} /> .NET 44562 // CACHE HOT</div>
          </div>
        </HudPanel>
      </motion.div>

      <motion.div variants={panelVariant}>
        <HudPanel title="//SYS" className="sys-panel">
          {sysRows.map((row) => (
            <div className="sys-row" key={row.label}>
              <LockKeyhole size={13} />
              <span>{row.label}</span>
              <b>{row.status}</b>
            </div>
          ))}
          <div className="disc-meter">
            <Disc3 size={16} />
            <span>887A // SIGNAL BUFFER</span>
          </div>
        </HudPanel>
      </motion.div>
    </motion.aside>
  );
}
