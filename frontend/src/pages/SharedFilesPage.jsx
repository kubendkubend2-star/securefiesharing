import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Check, Copy, Download, ExternalLink, Share2 } from "lucide-react";
import { downloadFileRequest, getFilesRequest } from "../api/api";
import { formatDate, formatFileSize, getErrorMessage } from "../utils/format";
import FileIcon from "../components/FileIcon";

const SharedFilesPage = () => {
  const [sharedFiles, setSharedFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    const fetchSharedFiles = async () => {
      try {
        const data = await getFilesRequest();
        const shared = (data.files || []).filter((file) => file.isShared);
        setSharedFiles(shared);
      } catch (err) {
        setError(getErrorMessage(err, "Failed to load shared files."));
      } finally {
        setLoading(false);
      }
    };

    fetchSharedFiles();
  }, []);

  const handleCopyLink = async (file) => {
    const url =
      file.shareUrl || `${window.location.origin}/share/${file.shareToken}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(file.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setError("Could not copy link automatically. Please open and copy it.");
    }
  };

  const handleDownload = async (file) => {
    try {
      await downloadFileRequest(file.id, file.originalName);
    } catch (err) {
      setError(getErrorMessage(err, "Failed to download file."));
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Shared Files</h1>
          <p className="page-subtitle">
            Manage your active sharing links and track downloads.
          </p>
        </div>

        <Link to="/files" className="btn btn-secondary">
          Share Another File
        </Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="card">
        <div className="section-header">
          <h2 className="section-title">
            Active Shared Links ({sharedFiles.length})
          </h2>
        </div>

        {loading ? (
          <div className="loading-screen" style={{ minHeight: "200px" }}>
            Loading shared files...
          </div>
        ) : sharedFiles.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <Share2 size={26} />
            </div>
            <h3>No shared files yet</h3>
            <p>
              Go to My Files and click Share on any file to create a unique link.
            </p>
            <Link to="/files" className="btn btn-primary btn-sm">
              Go to My Files
            </Link>
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="file-table">
              <thead>
                <tr>
                  <th>File Name</th>
                  <th>Size</th>
                  <th>Shared On</th>
                  <th>Downloads</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {sharedFiles.map((file) => {
                  const shareUrl =
                    file.shareUrl ||
                    `${window.location.origin}/share/${file.shareToken}`;
                  const isCopied = copiedId === file.id;

                  return (
                    <tr key={file.id}>
                      <td>
                        <div className="file-name-cell">
                          <div className="file-badge">
                            <FileIcon extension={file.extension} />
                          </div>
                          <div>
                            <div className="file-name-text">
                              {file.originalName}
                            </div>
                            <div className="file-meta-sub">{shareUrl}</div>
                          </div>
                        </div>
                      </td>
                      <td>{formatFileSize(file.size)}</td>
                      <td>{formatDate(file.sharedAt || file.createdAt)}</td>
                      <td>{file.downloadCount || 0}</td>
                      <td>
                        <div className="action-group">
                          <button
                            type="button"
                            className="btn btn-primary btn-sm"
                            onClick={() => handleCopyLink(file)}
                          >
                            {isCopied ? (
                              <Check size={15} />
                            ) : (
                              <Copy size={15} />
                            )}
                            <span>{isCopied ? "Copied!" : "Copy Link"}</span>
                          </button>

                          <a
                            href={shareUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="btn btn-secondary btn-sm"
                          >
                            <ExternalLink size={15} />
                            <span>View</span>
                          </a>

                          <button
                            type="button"
                            className="btn btn-outline btn-sm"
                            onClick={() => handleDownload(file)}
                          >
                            <Download size={15} />
                            <span>Download</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default SharedFilesPage;
