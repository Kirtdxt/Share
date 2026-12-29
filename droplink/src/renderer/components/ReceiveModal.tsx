import { useState } from "react";
import { formatBytes } from "../../shared/format";
import { IncomingOfferPrompt } from "../../shared/types";
import { IconFile, IconReceive } from "./Icons";

interface ReceiveModalProps {
  offer: IncomingOfferPrompt;
  onRespond: (transferId: string, accepted: boolean, trustSender: boolean) => void;
}

export default function ReceiveModal({ offer, onRespond }: ReceiveModalProps) {
  const [trustSender, setTrustSender] = useState(offer.isTrustedContact);
  const fileLabel = offer.files.length === 1 ? "1 file" : `${offer.files.length} files`;

  return (
    <div className="modal-backdrop">
      <div className="modal-card">
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
          <div className="dropzone-icon-wrap" style={{ width: 42, height: 42 }}>
            <IconReceive size={20} />
          </div>
          <div>
            <h2 style={{ margin: 0, fontSize: 17 }}>Incoming Transfer</h2>
            <p style={{ margin: "2px 0 0", fontSize: 13, color: "var(--text-muted)" }}>
              <strong>{offer.senderName}</strong> wants to send{" "}
              <strong>
                {fileLabel}, {formatBytes(offer.totalBytes)}
              </strong>
            </p>
          </div>
        </div>

        <div className="offer-file-list">
          {offer.files.slice(0, 20).map((file) => (
            <div key={file.index} className="offer-file-row">
              <span style={{ display: "inline-flex", alignItems: "center", gap: 7, minWidth: 0 }}>
                <IconFile size={13} />
                <span className="offer-file-name">{file.relativePath}</span>
              </span>
              <span style={{ color: "var(--text-muted)", flexShrink: 0 }}>
                {formatBytes(file.size)}
              </span>
            </div>
          ))}
          {offer.files.length > 20 && (
            <div style={{ fontSize: 12, color: "var(--text-muted)", textAlign: "center" }}>
              +{offer.files.length - 20} more files
            </div>
          )}
        </div>

        {!offer.isTrustedContact && offer.senderFingerprint && (
          <label className="trust-check">
            <input
              type="checkbox"
              checked={trustSender}
              onChange={(e) => setTrustSender(e.target.checked)}
            />
            Add {offer.senderName} to trusted contacts
          </label>
        )}

        <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 18 }}>
          <button className="btn" onClick={() => onRespond(offer.transferId, false, false)}>
            Decline
          </button>
          <button
            className="btn btn-primary"
            onClick={() => onRespond(offer.transferId, true, trustSender)}
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
