import React, { useState, useEffect, useCallback } from "react";
import {
  Activity,
  RefreshCw,
  Database,
  Server,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const toArray = (val) =>
  Array.isArray(val)
    ? val
    : val && typeof val === "object"
      ? Object.values(val)
      : [];

const AdminSystemPanel = ({ apiBase }) => {
  const [health, setHealth] = useState(null);
  const [uptime, setUptime] = useState([]);
  const [statsInfo, setStatsInfo] = useState(null);
  const [pinging, setPinging] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const loadSystem = useCallback(async () => {
    try {
      const [hRes, uRes, sRes] = await Promise.all([
        fetch(`${apiBase}/api/health`)
          .then((r) => r.json())
          .catch(() => null),
        fetch(`${apiBase}/api/uptime`)
          .then((r) => r.json())
          .catch(() => null),
        fetch(`${apiBase}/api/stats`)
          .then((r) => r.json())
          .catch(() => null),
      ]);
      if (hRes) setHealth(hRes);
      if (uRes?.projects) setUptime(toArray(uRes.projects));
      if (sRes?.stats || sRes?.data) setStatsInfo(sRes.stats || sRes.data);
    } catch {
      // Offline fallback
    }
  }, [apiBase]);

  useEffect(() => {
    loadSystem();
  }, [loadSystem]);
  const handlePing = async () => {
    setPinging(true);
    const data = await fetch(`${apiBase}/api/uptime/ping`, { method: "POST" })
      .then((r) => r.json())
      .catch(() => null);
    if (data?.projects) setUptime(toArray(data.projects));
    setPinging(false);
  };
  const handleRefreshStats = async () => {
    setRefreshing(true);
    const data = await fetch(`${apiBase}/api/stats/refresh`, { method: "POST" })
      .then((r) => r.json())
      .catch(() => null);
    if (data?.stats || data?.data) setStatsInfo(data.stats || data.data);
    setRefreshing(false);
  };

  const statTiles = [
    {
      label: "LeetCode",
      val: `${statsInfo?.leetcode?.totalSolved || 710}+ (${statsInfo?.leetcode?.rating || 1664})`,
    },
    {
      label: "CodeChef",
      val: `${statsInfo?.codechef?.rating || 1455} (${statsInfo?.codechef?.stars || 2}★)`,
    },
    {
      label: "Codeforces",
      val: `Rating ${statsInfo?.codeforces?.rating || 1106}`,
    },
    {
      label: "GitHub PRs",
      val: `${statsInfo?.github?.pullRequests || 22}+ merged`,
    },
  ];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: "16px",
        marginBottom: "24px",
      }}
    >
      <div className="glass-card" style={{ padding: "20px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "14px",
          }}
        >
          <h3
            style={{
              fontSize: "1rem",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <Activity size={17} color="var(--primary)" /> System &amp; Project
            Uptime
          </h3>
          <button
            onClick={handlePing}
            disabled={pinging}
            className="btn btn-outline btn-sm"
          >
            <RefreshCw size={13} /> {pinging ? "Pinging..." : "Ping Now"}
          </button>
        </div>
        <div
          style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
            marginBottom: "12px",
            fontSize: "0.8rem",
          }}
        >
          <span className="badge badge-emerald">
            <Server size={12} /> API: {health?.status || "Offline"}
          </span>
          <span className="badge">
            <Database size={12} /> DB:{" "}
            {health?.dbConnected ? "Connected" : "Memory"}
          </span>
          {health?.uptime && (
            <span className="tech-tag">
              Uptime: {Math.floor(health.uptime / 60)}m
            </span>
          )}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {uptime.map((p, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontSize: "0.84rem",
                padding: "8px 10px",
                borderRadius: "8px",
                background: "var(--bg-surface)",
                border: "1px solid var(--border)",
              }}
            >
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                {p.status === "online" || p.status === "up" ? (
                  <CheckCircle2 size={14} color="var(--success)" />
                ) : (
                  <AlertCircle size={14} color="var(--error)" />
                )}
                {p.name || p.label || "Service"}
              </span>
              <span className="tech-tag">
                {p.latencyMs || p.latency
                  ? `${p.latencyMs || p.latency}ms`
                  : p.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card" style={{ padding: "20px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "14px",
          }}
        >
          <h3 style={{ fontSize: "1rem" }}>Live Coding Stats Cache</h3>
          <button
            onClick={handleRefreshStats}
            disabled={refreshing}
            className="btn btn-outline btn-sm"
          >
            <RefreshCw size={13} />{" "}
            {refreshing ? "Syncing..." : "Force Refresh"}
          </button>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "10px",
            fontSize: "0.84rem",
          }}
        >
          {statTiles.map((t) => (
            <div
              key={t.label}
              style={{
                padding: "10px",
                borderRadius: "10px",
                background: "var(--bg-surface)",
                border: "1px solid var(--border)",
              }}
            >
              <span style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>
                {t.label}
              </span>
              <div style={{ fontWeight: "700" }}>{t.val}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export { AdminSystemPanel };
export default AdminSystemPanel;
