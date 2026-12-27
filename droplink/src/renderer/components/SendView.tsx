import React, { useState } from "react";
import { PeerDevice } from "../../shared/types";
import {
  IconFile,
  IconFolder,
  IconLaptop,
  IconRefresh,
  IconSend,
  IconShield,
  IconUpload,
  IconWifi,
  IconX
} from "./Icons";

interface SendViewProps {
  peers: PeerDevice[];
  queuedPaths: string[];
  scanning: boolean;
  onScan: () => void;
  onChooseFiles: () => void;
  onChooseFolder: () => void;
  onRemoveQueuedPath: (targetPath: string) => void;
  onClearQueue: () => void;
  onQueuePaths: (paths: string[]) => void;
  onSendToPeer: (peer: PeerDevice, overridePaths?: string[]) => void;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase() || "PC";
}

function getBaseName(fullPath: string): string {
  const parts = fullPath.split(/[\\/]+/).filter(Boolean);
  return parts[parts.length - 1] || fullPath;
}

function extractDroppedPaths(dataTransfer: DataTransfer): string[] {
  const paths: string[] = [];
  for (const file of Array.from(dataTransfer.files)) {
    const resolved = window.droplink.getPathForFile(file);
    if (resolved) {
      paths.push(resolved);
    }
  }
  return paths;
}

export default function SendView({
  peers,
  queuedPaths,
  scanning,
  onScan,
  onChooseFiles,
  onChooseFolder,
  onRemoveQueuedPath,
  onClearQueue,
  onQueuePaths,
  onSendToPeer
}: SendViewProps) {
  const [dropActive, setDropActive] = useState(false);
  const [dragPeerId, setDragPeerId] = useState<string | null>(null);

  const handleDropZone = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDropActive(false);
    const paths = extractDroppedPaths(e.dataTransfer);
    if (paths.length > 0) {
      onQueuePaths(paths);
    }
  };

  const handlePeerDrop = (e: React.DragEvent<HTMLDivElement>, peer: PeerDevice) => {
    e.preventDefault();
    e.stopPropagation();
    setDragPeerId(null);
    const paths = extractDroppedPaths(e.dataTransfer);
    if (paths.length > 0) {
      onSendToPeer(peer, paths);
    } else if (queuedPaths.length > 0) {
      onSendToPeer(peer);
    }
  };

  return (
    <div className="pane-content">
      <div className="pane-header">
        <div>
          <h1 className="pane-title">Share Nearby</h1>
          <p className="pane-subtitle">
            Drop files or folders below, then select a nearby PC to send over encrypted Wi-Fi.
          </p>
        </div>
        <button className="btn" onClick={onScan}>
          <IconRefresh size={15} className={scanning ? "spin" : ""} />
          {scanning ? "Scanning..." : "Scan"}
        </button>
      </div>

      <div
        className={`fluent-dropzone ${dropActive ? "drop-active" : ""}`}
        onDragOver={(e) => {
          e.preventDefault();
          setDropActive(true);
        }}
        onDragLeave={() => setDropActive(false)}
        onDrop={handleDropZone}
      >
        <div className="dropzone-main">
          <div className="dropzone-icon-wrap">
            <IconUpload size={22} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div className="dropzone-title">
              {queuedPaths.length > 0
                ? `${queuedPaths.length} item${queuedPaths.length === 1 ? "" : "s"} queued to send`
                : "Drop files or folders here"}
            </div>
            <div className="dropzone-sub">
              {queuedPaths.length > 0
                ? "Click any nearby device below to start sending"
                : "Or drag directly onto a device card · Encrypted with TLS + SHA-256"}
            </div>
          </div>
          <div className="dropzone-buttons">
            <button className="btn btn-primary" onClick={onChooseFiles}>
              <IconFile size={15} />
              Choose files
            </button>
            <button className="btn" onClick={onChooseFolder}>
              <IconFolder size={15} />
              Folder
            </button>
            {queuedPaths.length > 0 && (
              <button className="btn btn-danger" onClick={onClearQueue}>
                Clear
              </button>
            )}
          </div>
        </div>

        {queuedPaths.length > 0 && (
          <div className="queue-chips">
            {queuedPaths.map((p) => (
              <div key={p} className="queue-chip" title={p}>
                <IconFile size={13} />
                <span className="queue-chip-name">{getBaseName(p)}</span>
                <button
                  className="chip-remove"
                  onClick={() => onRemoveQueuedPath(p)}
                  title="Remove"
                >
                  <IconX size={12} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="section-head">
        <span>Nearby Devices</span>
        <span className="section-count">{peers.length} found</span>
      </div>

      {peers.length === 0 ? (
        <div className="empty-radar-card">
          <div className="mini-sonar">
            <div className="mini-sonar-ring" />
            <div className="mini-sonar-ring mini-sonar-ring-delay" />
            <div className="mini-sonar-core">
              <IconWifi size={22} />
            </div>
          </div>
          <div className="empty-title">Looking for nearby DropLink PCs...</div>
          <div className="empty-sub">
            Open DropLink on another PC on the same Private Wi-Fi network. Devices appear within 5 seconds.
          </div>
          <button className="btn" onClick={onScan} style={{ marginTop: 6 }}>
            <IconRefresh size={14} className={scanning ? "spin" : ""} />
            Scan again
          </button>
        </div>
      ) : (
        <div className="device-grid">
          {peers.map((peer) => (
            <div
              key={peer.id}
              className={`device-card ${dragPeerId === peer.id ? "device-card-drag" : ""}`}
              onClick={() => onSendToPeer(peer)}
              onDragOver={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setDragPeerId(peer.id);
              }}
              onDragLeave={() => setDragPeerId(null)}
              onDrop={(e) => handlePeerDrop(e, peer)}
            >
              <div className="device-card-top">
                <div className="device-avatar">
                  {getInitials(peer.name)}
                  <span className="device-badge-icon">
                    <IconLaptop size={11} />
                  </span>
                </div>
                <span className="device-mode-tag">
                  {peer.receivingMode === "contacts" ? (
                    <>
                      <IconShield size={11} /> Contacts
                    </>
                  ) : (
                    "Ready"
                  )}
                </span>
              </div>

              <div className="device-name" title={peer.name}>
                {peer.name}
              </div>
              <div className="device-meta">
                {peer.ip}:{peer.port}
              </div>

              <div className="device-cta">
                <IconSend size={13} />
                {dragPeerId === peer.id
                  ? "Drop to send"
                  : queuedPaths.length > 0
                    ? `Send ${queuedPaths.length} item${queuedPaths.length === 1 ? "" : "s"}`
                    : "Click or drop files"}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
