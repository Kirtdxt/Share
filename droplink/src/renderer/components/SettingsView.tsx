import { useEffect, useState } from "react";
import { AppStateSnapshot, ReceivingMode } from "../../shared/types";
import { IconFolder, IconShield } from "./Icons";

interface SettingsViewProps {
  state: AppStateSnapshot;
  onSaveName: (name: string) => Promise<void>;
  onChangeMode: (mode: ReceivingMode) => Promise<void>;
  onPickDownloadDir: () => Promise<void>;
  onOpenFolder: () => Promise<void>;
  onRemoveContact: (id: string) => Promise<void>;
  onOpenFirewallHelp: () => void;
}

export default function SettingsView({
  state,
  onSaveName,
  onChangeMode,
  onPickDownloadDir,
  onOpenFolder,
  onRemoveContact,
  onOpenFirewallHelp
}: SettingsViewProps) {
  const [nameInput, setNameInput] = useState(state.settings.deviceName);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setNameInput(state.settings.deviceName);
  }, [state.settings.deviceName]);

  const handleSaveName = async () => {
    await onSaveName(nameInput);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 1500);
  };

  return (
    <div className="pane-content">
      <div className="pane-header">
        <div>
          <h1 className="pane-title">Settings</h1>
          <p className="pane-subtitle">
            Personalize your device name, receiving privacy, storage folder, and trusted peers.
          </p>
        </div>
      </div>

      <div className="fluent-card">
        <div className="card-label">Device Name</div>
        <div className="path-row">
          <input
            className="text-input"
            style={{ flex: 1 }}
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
          />
          <button className="btn btn-primary" onClick={() => void handleSaveName()}>
            {savedNotice ? "Saved" : "Save"}
          </button>
        </div>
      </div>

      <div className="fluent-card">
        <div className="card-label">Receiving Mode</div>
        <div className="segmented">
          {(["off", "contacts", "everyone"] as ReceivingMode[]).map((mode) => (
            <button
              key={mode}
              className={state.settings.receivingMode === mode ? "active" : ""}
              onClick={() => void onChangeMode(mode)}
            >
              {mode === "off" ? "Off" : mode === "contacts" ? "Contacts only" : "Everyone"}
            </button>
          ))}
        </div>
      </div>

      <div className="fluent-card">
        <div className="card-label">Downloads Folder</div>
        <div className="path-row">
          <div className="code-box" style={{ flex: 1 }}>
            {state.settings.downloadDir}
          </div>
          <button className="btn" onClick={() => void onPickDownloadDir()}>
            <IconFolder size={15} />
            Change
          </button>
          <button className="btn" onClick={() => void onOpenFolder()}>
            Open folder
          </button>
        </div>
      </div>

      <div className="fluent-card">
        <div className="card-label">Trusted Contacts ({state.contacts.length})</div>
        {state.contacts.length === 0 ? (
          <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
            No trusted contacts yet. Check &ldquo;Add to trusted contacts&rdquo; when accepting an incoming transfer.
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {state.contacts.map((contact) => (
              <div
                key={contact.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "9px 12px",
                  borderRadius: 10,
                  border: "1px solid var(--border)",
                  background: "var(--bg)"
                }}
              >
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{contact.name}</div>
                  <div style={{ fontSize: 11, color: "var(--text-muted)" }}>
                    TLS Fingerprint: {contact.fingerprint.slice(0, 26)}...
                  </div>
                </div>
                <button
                  className="btn btn-danger"
                  style={{ padding: "5px 10px", fontSize: 12 }}
                  onClick={() => void onRemoveContact(contact.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="fluent-card">
        <div className="card-label">Network &amp; TLS Identity</div>
        <div className="path-row">
          <div className="code-box" style={{ flex: 1 }}>
            {state.localIp}:{state.localPort} · {state.localFingerprint.slice(0, 28)}...
          </div>
          <button className="btn" onClick={onOpenFirewallHelp}>
            <IconShield size={15} />
            Firewall Guide
          </button>
        </div>
      </div>
    </div>
  );
}
