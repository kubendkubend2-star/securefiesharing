import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Download, Search, Share2, Trash2, Upload } from "lucide-react";
import {
  deleteFileRequest,
  downloadFileRequest,
  getFilesRequest,
  shareFileRequest,
} from "../api/api";
import { formatDate, formatFileSize, getErrorMessage } from "../utils/format";
import FileIcon from "../components/FileIcon";
import ShareModal from "../components/ShareModal";

const MyFilesPage = () => {
  const [files, setFiles] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [shareData, setShareData] = useState(null);

  const loadFiles = async () => {
    try {
      const data = await getFilesRequest();
      setFiles(data.files || []);
    } catch (err) {
      setError(getErrorMessage(err, "Failed to load files."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFiles();
  }, []);

  const handleDownload = async (file) => {
    setError("");
    try {
      await downloadFileRequest(file.id, file.originalName);
    } catch (err) {
      setError(getErrorMessage(err, "Failed to download file."));
    }
  };

  const handleShare = async (file) => {
    setError("");
    try {
      const result = await shareFileRequest(file.id);
      setShareData({ file: result.file, shareUrl: result.shareUrl });
      setFiles((prev) =>
        prev.map((item) => (item.id === file.id ? result.file : item))
      );
    } catch (err) {
      setError(getErrorMessage(err, "Failed to generate share link."));
    }
  };

  const handleDelete = async (file) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${file.originalName}"?`
    );
    if (!confirmed) return;

    setError("");
    setSuccessMessage("");
    try {
      await deleteFileRequest(file.id);
      setFiles((prev) => prev.filter((item) => item.id !== file.id));
      setSuccessMessage(`"${file.originalName}" was deleted.`);
    } catch (err) {
      setError(getErrorMessage(err, "Failed to delete file."));
    }
  };

  const filteredFiles = files.filter((file) =>
    file.originalName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">My Files</h1>
          <p className="page-subtitle">
            View, download, share, or remove your uploaded files.
          </p>
        </div>

        <Link to="/upload" className="btn btn-primary">
          <Upload size={18} />
          <span>Upload File</span>
        </Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {successMessage && (
        <div className="alert alert-success">{successMessage}</div>
      )}

      <div className="card">
        <div className="section-header">
          <h2 className="section-title">All Files ({filteredFiles.length})</h2>

          <div className="search-input-wrap">
            <Search size={16} className="search-input-icon" />
            <input
              type="text"
              className="form-input search-input"
              placeholder="Search files..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <div className="loading-screen" style={{ minHeight: "200px" }}>
            Loading your files...
          </div>
        ) : filteredFiles.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <Upload size={26} />
            </div>
            <h3>
              {searchQuery ? "No matching files found" : "No files uploaded yet"}
            </h3>
            <p>
              {searchQuery
                ? "Try searching with a different keyword."
                : "Upload PDF, DOCX, JPG, PNG, or TXT files to see them here."}
            </p>
            {!searchQuery && (
              <Link to="/upload" className="btn btn-primary btn-sm">
                Upload File
              </Link>
            )}
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="file-table">
              <thead>
                <tr>
                  <th>File Name</th>
                  <th>Size</th>
                  <th>Upload Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredFiles.map((file) => (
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
                          <div className="file-meta-sub">
                            {file.extension.replace(".", "").toUpperCase()} file
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>{formatFileSize(file.size)}</td>
                    <td>{formatDate(file.createdAt)}</td>
                    <td>
                      <span
                        className={`status-pill ${
                          file.isShared ? "shared" : "private"
                        }`}
                      >
                        {file.isShared ? "Shared" : "Private"}
                      </span>
                    </td>
                    <td>
                      <div className="action-group">
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          onClick={() => handleDownload(file)}
                        >
                          <Download size={15} />
                          <span>Download</span>
                        </button>
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={() => handleShare(file)}
                        >
                          <Share2 size={15} />
                          <span>Share</span>
                        </button>
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(file)}
                        >
                          <Trash2 size={15} />
                          <span>Delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ShareModal
        file={shareData?.file}
        shareUrl={shareData?.shareUrl}
        onClose={() => setShareData(null)}
      />
    </div>
  );
};

export default MyFilesPage;
