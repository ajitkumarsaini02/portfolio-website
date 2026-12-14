import React from "react";
import { ArrowLeft, LogOut, RefreshCw, Sun, Moon } from "lucide-react";

const AdminHeader = ({
  onBackToHome,
  bgTheme,
  onToggleTheme,
  fetchData,
  loading,
  logout,
}) => (
  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "24px",
      flexWrap: "wrap",
      gap: "16px",
    }}
  >
    <div>
      <button
        onClick={onBackToHome}
        className="btn btn-outline btn-sm"
        style={{ marginBottom: "12px" }}
      >
        <ArrowLeft size={14} /> Back to Portfolio
      </button>
      <h1
        style={{
          fontSize: "1.85rem",
          fontWeight: "700",
          letterSpacing: "-0.025em",
        }}
      >
        Portfolio Admin Dashboard
      </h1>
      <p style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>
        Real-time analytics, MongoDB CMS editor, system health &amp; recruiter
        inquiries
      </p>
    </div>

    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      {onToggleTheme && (
        <button
          type="button"
          onClick={onToggleTheme}
          className="btn btn-outline btn-sm"
          title={`Switch to ${bgTheme === "light" ? "Dark" : "Light"} Mode`}
          aria-label={`Switch to ${bgTheme === "light" ? "Dark" : "Light"} Mode`}
        >
          {bgTheme === "light" ? <Moon size={14} /> : <Sun size={14} />}
          {bgTheme === "light" ? "Dark" : "Light"}
        </button>
      )}
      <button
        onClick={fetchData}
        disabled={loading}
        className="btn btn-outline btn-sm"
      >
        <RefreshCw size={14} className={loading ? "mp-spin" : ""} />{" "}
        {loading ? "Syncing..." : "Refresh"}
      </button>
      <button
        onClick={logout}
        className="btn btn-outline btn-sm"
        style={{ color: "#f87171", borderColor: "rgba(248, 113, 113, 0.3)" }}
      >
        <LogOut size={14} /> Logout
      </button>
    </div>
  </div>
);

export default AdminHeader;
