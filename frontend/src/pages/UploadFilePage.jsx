import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, CloudUpload, File, X } from "lucide-react";
import { uploadFileRequest } from "../api/api";
import { formatFileSize, getErrorMessage } from "../utils/format";

const ALLOWED_EXTENSIONS = [".pdf", ".docx", ".jpg", ".jpeg", ".png", ".txt"];
const MAX_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

const UploadFilePage = () => {
  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [uploadedFile, setUploadedFile] = useState(null);

  const validateAndSelectFile = (file) => {
    setError("");
    setUploadedFile(null);
    setProgress(0);

    if (!file) return;

    const lowerName = file.name.toLowerCase();
    const hasValidExt = ALLOWED_EXTENSIONS.some((ext) =>
      lowerName.endsWith(ext)
    );

    if (!hasValidExt) {
      setError(
        "Unsupported file type. Please choose a PDF, DOCX, JPG, PNG, or TXT file."
      );
      return;
    }

    if (file.size > MAX_SIZE_BYTES) {
      setError("File size exceeds the 10 MB limit.");
      return;
    }

    setSelectedFile(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    validateAndSelectFile(file);
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!selectedFile) {
      setError("Please select a file first.");
      return;
    }

    setUploading(true);
    setError("");
    setProgress(0);

    try {
      const data = await uploadFileRequest(selectedFile, setProgress);
      setUploadedFile(data.file);
      setSelectedFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (err) {
      setError(getErrorMessage(err, "Upload failed. Please try again."));
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Upload File</h1>
          <p className="page-subtitle">
            Supported formats: PDF, DOCX, JPG, PNG, TXT (Max size: 10 MB).
          </p>
        </div>
      </div>

      <div className="card upload-card">
        {error && <div className="alert alert-error">{error}</div>}

        {uploadedFile && (
          <div className="alert alert-success" style={{ flexWrap: "wrap" }}>
            <CheckCircle2 size={19} />
            <span style={{ flex: 1 }}>
              <strong>{uploadedFile.originalName}</strong> uploaded
              successfully!
            </span>
            <Link to="/files" className="btn btn-secondary btn-sm">
              View My Files
            </Link>
          </div>
        )}

        <form onSubmit={handleUpload}>
          <div
            className={`dropzone ${isDragging ? "dragging" : ""}`}
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.docx,.jpg,.jpeg,.png,.txt"
              style={{ display: "none" }}
              onChange={(e) => validateAndSelectFile(e.target.files?.[0])}
            />

            <div className="dropzone-icon">
              <CloudUpload size={28} />
            </div>
            <h3 style={{ fontSize: "1.08rem", marginBottom: "6px" }}>
              Click to browse or drag and drop a file here
            </h3>
            <p style={{ color: "var(--text-muted)", fontSize: "0.88rem" }}>
              PDF, DOCX, JPG, PNG, or TXT up to 10 MB
            </p>
          </div>

          {selectedFile && (
            <div className="selected-file-box">
              <div
                style={{ display: "flex", alignItems: "center", gap: "12px" }}
              >
                <div className="file-badge">
                  <File size={19} />
                </div>
                <div>
                  <div className="file-name-text">{selectedFile.name}</div>
                  <div className="file-meta-sub">
                    {formatFileSize(selectedFile.size)}
                  </div>
                </div>
              </div>

              {!uploading && (
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => {
                    setSelectedFile(null);
                    if (fileInputRef.current) fileInputRef.current.value = "";
                  }}
                >
                  <X size={15} />
                  <span>Remove</span>
                </button>
              )}
            </div>
          )}

          {uploading && (
            <div>
              <div className="progress-bar-track">
                <div
                  className="progress-bar-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p
                style={{
                  marginTop: "8px",
                  fontSize: "0.85rem",
                  color: "var(--text-muted)",
                }}
              >
                Uploading... {progress}%
              </p>
            </div>
          )}

          <div
            style={{
              display: "flex",
              gap: "12px",
              marginTop: "22px",
              justifyContent: "flex-end",
            }}
          >
            <Link to="/files" className="btn btn-outline">
              Cancel
            </Link>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={!selectedFile || uploading}
            >
              <CloudUpload size={18} />
              <span>{uploading ? "Uploading..." : "Upload File"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UploadFilePage;
