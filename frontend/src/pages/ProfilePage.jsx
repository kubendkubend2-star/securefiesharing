import { useEffect, useState } from "react";
import { Mail, Shield, User } from "lucide-react";
import { getProfileRequest } from "../api/api";
import { formatDate, formatFileSize, getErrorMessage } from "../utils/format";

const ProfilePage = () => {
  const [profile, setProfile] = useState(null);
  const [stats, setStats] = useState({
    totalFiles: 0,
    sharedFiles: 0,
    totalStorageBytes: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data = await getProfileRequest();
        setProfile(data.user);
        setStats(data.stats);
      } catch (err) {
        setError(getErrorMessage(err, "Failed to load profile."));
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  if (loading) {
    return <div className="loading-screen">Loading profile...</div>;
  }

  const initial = (profile?.username?.[0] || "U").toUpperCase();

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Profile</h1>
          <p className="page-subtitle">
            Your account details and storage usage summary.
          </p>
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="profile-grid">
        <div className="card">
          <div className="profile-avatar">{initial}</div>
          <h2 className="section-title">{profile?.username}</h2>
          <p style={{ color: "var(--text-muted)", fontSize: "0.92rem" }}>
            {profile?.email}
          </p>

          <div className="info-list" style={{ marginTop: "22px" }}>
            <div className="info-row">
              <span
                className="info-label"
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <User size={16} /> Username
              </span>
              <span className="info-value">{profile?.username}</span>
            </div>

            <div className="info-row">
              <span
                className="info-label"
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <Mail size={16} /> Email
              </span>
              <span className="info-value">{profile?.email}</span>
            </div>

            <div className="info-row">
              <span
                className="info-label"
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <Shield size={16} /> Member Since
              </span>
              <span className="info-value">
                {formatDate(profile?.createdAt)}
              </span>
            </div>
          </div>
        </div>

        <div className="card">
          <h2 className="section-title">Storage &amp; Sharing Overview</h2>
          <p
            style={{
              color: "var(--text-muted)",
              fontSize: "0.9rem",
              marginTop: "4px",
            }}
          >
            Summary of files stored in your private vault.
          </p>

          <div className="info-list" style={{ marginTop: "22px" }}>
            <div className="info-row">
              <span className="info-label">Total Uploaded Files</span>
              <span className="info-value">{stats.totalFiles}</span>
            </div>

            <div className="info-row">
              <span className="info-label">Shared Files</span>
              <span className="info-value">{stats.sharedFiles}</span>
            </div>

            <div className="info-row">
              <span className="info-label">Total Storage Used</span>
              <span className="info-value">
                {formatFileSize(stats.totalStorageBytes)}
              </span>
            </div>

            <div className="info-row">
              <span className="info-label">Allowed File Types</span>
              <span className="info-value">PDF, DOCX, JPG, PNG, TXT</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
