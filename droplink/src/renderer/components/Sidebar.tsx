import { AppStateSnapshot, ReceivingMode } from "../../shared/types";
import {
  IconHistory,
  IconLaptop,
  IconReceive,
  IconSend,
  IconSettings
} from "./Icons";

export type NavTab = "send" | "receive" | "history" | "settings";

interface SidebarProps {
  activeTab: NavTab;
  state: AppStateSnapshot;
  onSelectTab: (tab: NavTab) => void;
  onCycleReceivingMode: () => void;
}

export default function Sidebar({
  activeTab,
  state,
  onSelectTab,
  onCycleReceivingMode
}: SidebarProps) {
  const mode: ReceivingMode = state.settings.receivingMode;
  const dotClass =
    mode === "off" ? "dot dot-off" : mode === "contacts" ? "dot dot-contacts" : "dot";
  const modeLabel =
    mode === "off" ? "Receiving: Off" : mode === "contacts" ? "Contacts Only" : "Everyone";

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-logo">
          <IconSend size={16} />
        </div>
        <div>
          <div className="brand-title">DropLink</div>
          <div className="brand-sub">LAN AirDrop</div>
        </div>
      </div>

      <nav className="sidebar-nav">
        <button
          className={`nav-item ${activeTab === "send" ? "active" : ""}`}
          onClick={() => onSelectTab("send")}
        >
          <IconSend size={17} />
          <span>Share Nearby</span>
          {state.peers.length > 0 && <span className="nav-badge">{state.peers.length}</span>}
        </button>

        <button
          className={`nav-item ${activeTab === "receive" ? "active" : ""}`}
          onClick={() => onSelectTab("receive")}
        >
          <IconReceive size={17} />
          <span>Receive</span>
        </button>

        <button
          className={`nav-item ${activeTab === "history" ? "active" : ""}`}
          onClick={() => onSelectTab("history")}
        >
          <IconHistory size={17} />
          <span>History</span>
          {state.history.length > 0 && (
            <span className="nav-badge">{state.history.length}</span>
          )}
        </button>

        <button
          className={`nav-item ${activeTab === "settings" ? "active" : ""}`}
          onClick={() => onSelectTab("settings")}
        >
          <IconSettings size={17} />
          <span>Settings</span>
        </button>
      </nav>

      <div className="sidebar-footer">
        <div className="this-device-card">
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div className="this-device-icon">
              <IconLaptop size={16} />
            </div>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div className="this-device-name" title={state.settings.deviceName}>
                {state.settings.deviceName}
              </div>
              <div className="this-device-ip">
                {state.localIp}:{state.localPort}
              </div>
            </div>
          </div>

          <button
            className="sidebar-mode-btn"
            onClick={onCycleReceivingMode}
            title="Click to cycle receiving mode"
          >
            <span className={dotClass} />
            <span>{modeLabel}</span>
          </button>
        </div>
      </div>
    </aside>
  );
}
