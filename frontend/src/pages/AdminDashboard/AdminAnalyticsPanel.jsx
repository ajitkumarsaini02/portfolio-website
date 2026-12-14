import React from "react";
import { BarChart3, Globe, FileDown } from "lucide-react";

const AdminAnalyticsPanel = ({ analytics }) => {
  const sources = analytics?.resumeSources || [];
  const pages = analytics?.pageViews || [];
  const daily = analytics?.dailyActivity || [];
  const maxSource = Math.max(...sources.map((s) => s.count), 1);

  const groupedDays = daily.reduce((acc, item) => {
    const d = item._id.date;
    if (!acc[d]) acc[d] = { date: d, visits: 0, resumes: 0 };
    if (item._id.type === "visit") acc[d].visits += item.count;
    else acc[d].resumes += item.count;
    return acc;
  }, {});
  const dayList = Object.values(groupedDays).slice(-7);
  const maxDayActivity = Math.max(
    ...dayList.map((d) => d.visits + d.resumes),
    1,
  );

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        gap: "16px",
        marginBottom: "24px",
      }}
    >
      <div className="glass-card" style={{ padding: "20px" }}>
        <h3
          style={{
            fontSize: "0.98rem",
            marginBottom: "14px",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <FileDown size={16} color="var(--primary)" /> Resume Download Sources
        </h3>
        {sources.length === 0 ? (
          <p style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            No tracked download events yet.
          </p>
        ) : (
          <div
            style={{ display: "flex", flexDirection: "column", gap: "10px" }}
          >
            {sources.map((s) => (
              <div key={s._id}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "0.8rem",
                    marginBottom: "4px",
                  }}
                >
                  <span>{s._id || "direct"}</span>
                  <strong>{s.count}</strong>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${(s.count / maxSource) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="glass-card" style={{ padding: "20px" }}>
        <h3
          style={{
            fontSize: "0.98rem",
            marginBottom: "14px",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <Globe size={16} color="var(--primary)" /> Top Visited Pages
        </h3>
        {pages.length === 0 ? (
          <p style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            No page view events yet.
          </p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {pages.map((p) => (
              <div
                key={p._id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "0.84rem",
                  padding: "6px 10px",
                  borderRadius: "8px",
                  background: "var(--bg-surface)",
                  border: "1px solid var(--border)",
                }}
              >
                <span style={{ fontFamily: "var(--font-mono)" }}>
                  {p._id || "/"}
                </span>
                <span className="badge">{p.count}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="glass-card" style={{ padding: "20px" }}>
        <h3
          style={{
            fontSize: "0.98rem",
            marginBottom: "14px",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <BarChart3 size={16} color="var(--primary)" /> Last 7 Days Activity
        </h3>
        {dayList.length === 0 ? (
          <p style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
            No recent activity recorded.
          </p>
        ) : (
          <div className="mp-bar-chart">
            {dayList.map((d) => {
              const total = d.visits + d.resumes;
              const pct = Math.max(
                12,
                Math.round((total / maxDayActivity) * 100),
              );
              return (
                <div
                  key={d.date}
                  className="mp-bar-col"
                  title={`${d.date}: ${d.visits} visits, ${d.resumes} CV`}
                >
                  <span
                    style={{
                      fontSize: "0.7rem",
                      fontWeight: "600",
                      color: "var(--text-main)",
                    }}
                  >
                    {total}
                  </span>
                  <div className="mp-bar-fill" style={{ height: `${pct}%` }} />
                  <span className="mp-bar-label">{d.date.slice(5)}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export { AdminAnalyticsPanel };
export default AdminAnalyticsPanel;
