import { formatBytes } from "../../shared/format";
import { TransferHistoryItem } from "../../shared/types";
import { IconFolder, IconHistory, IconReceive, IconSend } from "./Icons";

interface HistoryViewProps {
  history: TransferHistoryItem[];
  onClear: () => void;
  onOpenFolder: (dir?: string) => void;
}

export default function HistoryView({ history, onClear, onOpenFolder }: HistoryViewProps) {
  return (
    <div className="pane-content">
      <div className="pane-header">
        <div>
          <h1 className="pane-title">Transfer History</h1>
          <p className="pane-subtitle">
            Recent peer-to-peer sends and receives with SHA-256 verification status.
          </p>
        </div>
        {history.length > 0 && (
          <button className="btn" onClick={onClear}>
            Clear history
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="empty-radar-card" style={{ padding: "42px 24px" }}>
          <div className="dropzone-icon-wrap">
            <IconHistory size={22} />
          </div>
          <div className="empty-title">No transfers yet</div>
          <div className="empty-sub">
            Completed, declined, and cancelled transfers will appear here.
          </div>
        </div>
      ) : (
        <div className="history-list">
          {history.map((item) => (
            <div key={item.id} className="history-row">
              <div className={`history-dir-icon ${item.direction === "send" ? "dir-send" : "dir-recv"}`}>
                {item.direction === "send" ? <IconSend size={16} /> : <IconReceive size={16} />}
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="history-name" title={item.fileName}>
                  {item.fileName}
                </div>
                <div className="history-meta">
                  {item.direction === "send" ? "Sent to" : "Received from"}{" "}
                  <strong>{item.peerName}</strong> · {formatBytes(item.totalBytes)} ·{" "}
                  {new Date(item.timestamp).toLocaleString()}
                </div>
                {item.error && (
                  <div style={{ fontSize: 11, color: "var(--danger)", marginTop: 2 }}>
                    {item.error}
                  </div>
                )}
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                {item.verified && (
                  <span className="badge badge-completed">SHA-256 OK</span>
                )}
                <span className={`badge badge-${item.status}`}>{item.status}</span>
                {item.direction === "receive" && item.status === "completed" && (
                  <button
                    className="btn"
                    style={{ padding: "5px 10px", fontSize: 12 }}
                    onClick={() => onOpenFolder(item.savedDir)}
                  >
                    <IconFolder size={13} />
                    Open
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
