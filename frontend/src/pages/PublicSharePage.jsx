import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Download, ShieldCheck } from "lucide-react";
import {
  getSharedFileDownloadUrl,
  getSharedFileRequest,
} from "../api/api";
import { formatDate, formatFileSize, getErrorMessage } from "../utils/format";
import FileIcon from "../components/FileIcon";

const PublicSharePage = () => {
  const { token } = useParams();
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadSharedFile = async () => {
      try {
        const data = await getSharedFileRequest(token);
        setFile(data.file);
      } catch (err) {
        setError(
          getErrorMessage(
            err,
            "This shared link is invalid or the file is no longer available."
          )
        );
      } finally {
        setLoading(false);
      }
    };

    loadSharedFile();
  }, [token]);

  return (
    <div className="auth-page">
      <div className="public-share-card">
        <div className="auth-header" style={{ marginBottom: "22px" }}>
          <div className="auth-logo">
            <ShieldCheck size={26} />
          </div>
          <h1>VaultShare</h1>
          <p>Secure Shared File Download</p>
        </div>

        {loading ? (
          <div className="loading-screen" style={{ minHeight: "160px" }}>
            Loading shared file details...
          </div>
        ) : error ? (
          <div style={{ textAlign: "center" }}>
            <div className="alert alert-error">{error}</div>
            <Link to="/login" className="btn btn-secondary">
              Go to VaultShare Login
            </Link>
          </div>
        ) : (
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                padding: "16px",
                borderRadius: "14px",
                backgroundColor: "#faf8ff",
                border: "1px solid var(--primary-soft)",
                marginBottom: "20px",
              }}
            >
              <div
                className="file-badge"
                style={{ width: "46px", height: "46px" }}
              >
                <FileIcon extension={file.extension} size={22} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div className="file-name-text">{file.originalName}</div>
                <div className="file-meta-sub">
                  {formatFileSize(file.size)} &bull;{" "}
                  {file.extension.replace(".", "").toUpperCase()} file
                </div>
              </div>
            </div>

            <div className="info-list" style={{ marginBottom: "24px" }}>
              <div className="info-row">
                <span className="info-label">Shared By</span>
                <span className="info-value">{file.ownerName}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Shared On</span>
                <span className="info-value">
                  {formatDate(file.sharedAt || file.createdAt)}
                </span>
              </div>
              <div className="info-row">
                <span className="info-label">File Size</span>
                <span className="info-value">{formatFileSize(file.size)}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Downloads</span>
                <span className="info-value">{file.downloadCount}</span>
              </div>
            </div>

            <a
              href={getSharedFileDownloadUrl(token)}
              className="btn btn-primary"
              style={{ width: "100%" }}
              onClick={() =>
                setFile((prev) =>
                  prev
                    ? { ...prev, downloadCount: (prev.downloadCount || 0) + 1 }
                    : prev
                )
              }
            >
              <Download size={18} />
              <span>Download File</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default PublicSharePage;
