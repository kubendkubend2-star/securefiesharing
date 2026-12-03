import { useState } from "react";
import { Menu, ShieldCheck } from "lucide-react";
import Sidebar from "./Sidebar";

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app-shell">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="main-area">
        <header className="mobile-topbar">
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div
              className="brand-icon"
              style={{ width: 34, height: 34, borderRadius: 10 }}
            >
              <ShieldCheck size={18} />
            </div>
            <span className="brand-title">VaultShare</span>
          </div>

          <button
            type="button"
            className="menu-toggle"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>
        </header>

        <main className="page-content">{children}</main>
      </div>
    </div>
  );
};

export default Layout;
