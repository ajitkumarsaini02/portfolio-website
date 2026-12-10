import React, { useState, useEffect, useCallback } from "react";
import { ArrowLeft, LogOut, RefreshCw, BarChart3, Inbox, Database, Activity, Sun, Moon } from "lucide-react";
import { useAdminAuth } from "./useAdminAuth";
import AdminLogin from "./AdminLogin";
import AdminStatsBar from "./AdminStatsBar";
import AdminAnalyticsPanel from "./AdminAnalyticsPanel";
import AdminSystemPanel from "./AdminSystemPanel";
import AdminMessagesTable from "./AdminMessagesTable";
import AdminPortfolioEditor from "./AdminPortfolioEditor";
import AdminReplyModal from "./AdminReplyModal";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

const AdminDashboard = ({ onBackToHome, bgTheme = "dark", onToggleTheme }) => {
  const { token, isAuthenticated, loading: authLoading, error: authError, login, logout } = useAdminAuth();
  const [activeTab, setActiveTab] = useState("overview");
  const [messages, setMessages] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(false);
  const [activeReply, setActiveReply] = useState(null);

  const fetchData = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    try {
      const [mRes, aRes] = await Promise.all([
        fetch(`${API_BASE}/api/admin/messages?status=${filter}`, { headers: { Authorization: `Bearer ${token}` } }),
        fetch(`${API_BASE}/api/analytics/summary`),
      ]);
      const [mJson, aJson] = await Promise.all([mRes.json(), aRes.json()]);
      if (mJson?.success) setMessages(mJson.messages || []);
      if (aJson?.success) setAnalytics(aJson);
    } finally {
      setLoading(false);
    }
  }, [token, filter]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const mutateMessage = async (path, method, body) => {
    await fetch(`${API_BASE}${path}`, {
      method,
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      ...(body ? { body: JSON.stringify(body) } : {}),
    }).catch(() => {});
    fetchData();
  };

  if (!isAuthenticated) {
    return (
      <AdminLogin
        onLogin={login}
        loading={authLoading}
        error={authError}
        onBackToHome={onBackToHome}
        bgTheme={bgTheme}
        onToggleTheme={onToggleTheme}
      />
    );
  }

  const unreadCount = analytics?.unreadMessages ?? messages.filter((m) => m.status === "unread").length;

  const tabs = [
    { id: "overview", label: "Overview", icon: BarChart3 },
    { id: "inbox", label: "Inquiries Inbox", icon: Inbox, badge: unreadCount },
    { id: "cms", label: "Portfolio CMS", icon: Database },
    { id: "system", label: "System & Uptime", icon: Activity },
  ];

  return (
    <div style={{ maxWidth: "1140px", margin: "0 auto", padding: "40px 24px 80px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px", flexWrap: "wrap", gap: "16px" }}>
        <div>
          <button onClick={onBackToHome} className="btn btn-outline btn-sm" style={{ marginBottom: "12px" }}>
            <ArrowLeft size={14} /> Back to Portfolio
          </button>
          <h1 style={{ fontSize: "1.85rem", fontWeight: "700", letterSpacing: "-0.025em" }}>Portfolio Admin Dashboard</h1>
          <p style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>
            Real-time analytics, MongoDB CMS editor, system health &amp; recruiter inquiries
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
          <button onClick={fetchData} disabled={loading} className="btn btn-outline btn-sm">
            <RefreshCw size={14} className={loading ? "mp-spin" : ""} /> {loading ? "Syncing..." : "Refresh"}
          </button>
          <button onClick={logout} className="btn btn-outline btn-sm" style={{ color: "#f87171", borderColor: "rgba(248, 113, 113, 0.3)" }}>
            <LogOut size={14} /> Logout
          </button>
        </div>
      </div>

      <AdminStatsBar stats={analytics} />

      <div className="mp-admin-tabs" role="tablist" aria-label="Admin sections">
        {tabs.map(({ id, label, icon: Icon, badge }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={activeTab === id}
            className={`mp-admin-tab ${activeTab === id ? "active" : ""}`}
            onClick={() => setActiveTab(id)}
          >
            <Icon size={15} />
            <span>{label}</span>
            {badge > 0 && <span className="mp-admin-badge">{badge}</span>}
          </button>
        ))}
      </div>

      {activeTab === "overview" && (
        <>
          <AdminAnalyticsPanel analytics={analytics} />
          <AdminMessagesTable
            messages={messages}
            filter={filter}
            setFilter={setFilter}
            onUpdateStatus={(id, status) => mutateMessage(`/api/admin/messages/${id}`, "PATCH", { status })}
            onUpdateMeta={(id, meta) => mutateMessage(`/api/admin/messages/${id}/meta`, "PATCH", meta)}
            onDelete={(id) => window.confirm("Delete this message?") && mutateMessage(`/api/admin/messages/${id}`, "DELETE")}
            onOpenReply={setActiveReply}
            loading={loading}
          />
        </>
      )}

      {activeTab === "inbox" && (
        <AdminMessagesTable
          messages={messages}
          filter={filter}
          setFilter={setFilter}
          onUpdateStatus={(id, status) => mutateMessage(`/api/admin/messages/${id}`, "PATCH", { status })}
          onUpdateMeta={(id, meta) => mutateMessage(`/api/admin/messages/${id}/meta`, "PATCH", meta)}
          onDelete={(id) => window.confirm("Delete this message?") && mutateMessage(`/api/admin/messages/${id}`, "DELETE")}
          onOpenReply={setActiveReply}
          loading={loading}
        />
      )}

      {activeTab === "cms" && <AdminPortfolioEditor token={token} apiBase={API_BASE} />}

      {activeTab === "system" && <AdminSystemPanel apiBase={API_BASE} />}

      {activeReply && (
        <AdminReplyModal
          message={activeReply}
          token={token}
          apiBase={API_BASE}
          onClose={() => setActiveReply(null)}
          onSuccess={() => {
            setActiveReply(null);
            fetchData();
          }}
        />
      )}
    </div>
  );
};

export { AdminDashboard };
export default AdminDashboard;
