import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Download,
  FolderOpen,
  Share2,
  Upload,
} from "lucide-react";
import {
  downloadFileRequest,
  getFilesRequest,
  shareFileRequest,
} from "../api/api";
import { useAuth } from "../context/AuthContext";
import { formatDate, formatFileSize, getErrorMessage } from "../utils/format";
import FileIcon from "../components/FileIcon";
import ShareModal from "../components/ShareModal";

const DashboardPage = () => {
  const { user } = useAuth();
  const [files, setFiles] = useState([]);
  const [stats, setStats] = useState({ totalFiles: 0, sharedFiles: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [shareData, setShareData] = useState(null);

  const loadDashboard = async () => {
    try {
      const data = await getFilesRequest();
      setFiles(data.files || []);
      setStats(data.stats || { totalFiles: 0, sharedFiles: 0 });
    } catch (err) {
      setError(getErrorMessage(err, "Failed to load dashboard data."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const handleDownload = async (file) => {
    try {
      await downloadFileRequest(file.id, file.originalName);
    } catch (err) {
      setError(getErrorMessage(err, "Could not download file."));
    }
  };

  const handleShare = async (file) => {
    try {
      const result = await shareFileRequest(file.id);
      setShareData({ file: result.file, shareUrl: result.shareUrl });
      setFiles((prev) =>
        prev.map((item) => (item.id === file.id ? result.file : item))
      );
      if (!file.isShared) {
        setStats((prev) => ({ ...prev, sharedFiles: prev.sharedFiles + 1 }));
      }
    } catch (err) {
      setError(getErrorMessage(err, "Could not generate share link."));
    }
  };

  const recentFiles = files.slice(0, 5);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">
            Welcome back, {user?.username || "User"}!
          </h1>
          <p className="page-subtitle">
            Here is a quick overview of your secure files and shared links.
          </p>
        </div>

        <Link to="/upload" className="btn btn-primary">
          <Upload size={18} />
          <span>Upload File</span>
        </Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="stats-grid">
        <div className="card stat-card">
          <div className="stat-icon">
            <FolderOpen size={24} />
          </div>
          <div>
            <div className="stat-label">Total Files</div>
            <div className="stat-value">{stats.totalFiles}</div>
          </div>
        </div>

        <div className="card stat-card">
          <div className="stat-icon green">
            <Share2 size={24} />
          </div>
          <div>
            <div className="stat-label">Shared Files</div>
            <div className="stat-value">{stats.sharedFiles}</div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="section-header">
          <h2 className="section-title">Recent Files</h2>
          <Link to="/files" className="btn btn-secondary btn-sm">
            View All Files
          </Link>
        </div>

        {loading ? (
          <div className="loading-screen" style={{ minHeight: "180px" }}>
            Loading recent files...
          </div>
        ) : recentFiles.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              <Upload size={26} />
            </div>
            <h3>No files uploaded yet</h3>
            <p>Upload your first document or image to get started.</p>
            <Link to="/upload" className="btn btn-primary btn-sm">
              Upload Your First File
            </Link>
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="file-table">
              <thead>
                <tr>
                  <th>File Name</th>
                  <th>Size</th>
                  <th>Uploaded</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {recentFiles.map((file) => (
                  <tr key={file.id}>
                    <td>
                      <div className="file-name-cell">
                        <div className="file-badge">
                          <FileIcon extension={file.extension} />
                        </div>
                        <span className="file-name-text">
                          {file.originalName}
                        </span>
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

export default DashboardPage;
