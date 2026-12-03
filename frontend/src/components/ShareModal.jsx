import { useState } from "react";
import { Check, Copy, ExternalLink, X } from "lucide-react";

const ShareModal = ({ file, shareUrl, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!file || !shareUrl) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const input = document.getElementById("share-link-input");
      if (input) {
        input.select();
        document.execCommand("copy");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="section-title">Share File Link</h3>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={16} />
          </button>
        </div>

        <p style={{ color: "var(--text-muted)", fontSize: "0.92rem" }}>
          Anyone with this link can view details and download{" "}
          <strong style={{ color: "var(--text-main)" }}>
            {file.originalName}
          </strong>
          .
        </p>

        <div className="share-link-box">
          <input
            id="share-link-input"
            type="text"
            readOnly
            value={shareUrl}
            className="form-input"
            onClick={(e) => e.target.select()}
          />
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleCopy}
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            <span>{copied ? "Copied!" : "Copy"}</span>
          </button>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: "10px",
            marginTop: "20px",
          }}
        >
          <a
            href={shareUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary btn-sm"
          >
            <ExternalLink size={15} />
            <span>Open Share Page</span>
          </a>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={onClose}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShareModal;
