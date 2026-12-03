import { NavLink, useNavigate } from "react-router-dom";
import {
  FolderOpen,
  LayoutDashboard,
  LogOut,
  Share2,
  ShieldCheck,
  Upload,
  User,
  X,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/files", label: "My Files", icon: FolderOpen },
  { to: "/upload", label: "Upload File", icon: Upload },
  { to: "/shared", label: "Shared Files", icon: Share2 },
  { to: "/profile", label: "Profile", icon: User },
];

const Sidebar = ({ isOpen, onClose }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    onClose();
    navigate("/login");
  };

  return (
    <>
      <div
        className={`sidebar-overlay ${isOpen ? "open" : ""}`}
        onClick={onClose}
      />

      <aside className={`sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-icon">
            <ShieldCheck size={22} />
          </div>
          <div style={{ flex: 1 }}>
            <div className="brand-title">VaultShare</div>
            <div className="brand-subtitle">Secure File Sharing</div>
          </div>
          {isOpen && (
            <button
              type="button"
              className="menu-toggle"
              onClick={onClose}
              aria-label="Close menu"
            >
              <X size={18} />
            </button>
          )}
        </div>

        <nav className="sidebar-nav">
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={19} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button
            type="button"
            onClick={handleLogout}
            className="nav-link logout-btn"
          >
            <LogOut size={19} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
