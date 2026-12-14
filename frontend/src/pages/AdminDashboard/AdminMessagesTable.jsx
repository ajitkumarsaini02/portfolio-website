import React, { useState } from "react";
import { Search, Download } from "lucide-react";
import AdminMessageCard from "./AdminMessageCard";

const AdminMessagesTable = ({
  messages,
  filter,
  setFilter,
  onUpdateStatus,
  onUpdateMeta,
  onDelete,
  onOpenReply,
  loading,
}) => {
  const [search, setSearch] = useState("");
  const filters = ["all", "starred", "unread", "read", "replied"];

  const visibleMessages = messages.filter((m) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return [m.name, m.email, m.subject, m.message, m.note].some((v) =>
      String(v || "")
        .toLowerCase()
        .includes(q),
    );
  });

  const exportCsv = () => {
    const header = [
      "Name",
      "Email",
      "Subject",
      "Status",
      "Starred",
      "Note",
      "Date",
    ];
    const rows = visibleMessages.map((m) =>
      [
        m.name,
        m.email,
        m.subject,
        m.status,
        m.starred ? "Yes" : "No",
        m.note || "",
        new Date(m.createdAt).toISOString(),
      ]
        .map((val) => `"${String(val).replace(/"/g, '""')}"`)
        .join(","),
    );
    const blob = new Blob([[header.join(","), ...rows].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "portfolio-inquiries.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="glass-card"
      style={{ padding: "24px", borderRadius: "16px" }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "16px",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <h3 style={{ fontSize: "1.1rem", fontWeight: "600" }}>
          Inquiries Inbox ({visibleMessages.length})
        </h3>
        <div
          style={{
            display: "flex",
            gap: "8px",
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          <div style={{ position: "relative" }}>
            <Search
              size={14}
              style={{
                position: "absolute",
                left: "10px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "var(--text-dim)",
              }}
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, email, subject..."
              className="form-input"
              style={{
                padding: "6px 12px 6px 30px",
                fontSize: "0.8rem",
                width: "220px",
              }}
            />
          </div>
          <button
            onClick={exportCsv}
            className="btn btn-outline btn-sm"
            title="Export filtered leads as CSV"
          >
            <Download size={13} /> Export CSV
          </button>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          gap: "8px",
          flexWrap: "wrap",
          marginBottom: "18px",
        }}
      >
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`filter-btn ${filter === f ? "active" : ""}`}
            style={{ textTransform: "capitalize" }}
          >
            {f}
          </button>
        ))}
      </div>

      {loading ? (
        <p
          style={{
            textAlign: "center",
            color: "var(--text-muted)",
            padding: "20px",
          }}
        >
          Loading messages...
        </p>
      ) : visibleMessages.length === 0 ? (
        <p
          style={{
            textAlign: "center",
            color: "var(--text-muted)",
            padding: "40px",
          }}
        >
          No matching messages found.
        </p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          {visibleMessages.map((m) => (
            <AdminMessageCard
              key={m._id}
              m={m}
              onUpdateStatus={onUpdateStatus}
              onUpdateMeta={onUpdateMeta}
              onDelete={onDelete}
              onOpenReply={onOpenReply}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export { AdminMessagesTable };
export default AdminMessagesTable;
