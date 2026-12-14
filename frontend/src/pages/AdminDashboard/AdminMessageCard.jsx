import React, { useState } from "react";
import {
  Mail,
  CheckCircle,
  Reply,
  Trash2,
  Calendar,
  User,
  ExternalLink,
  Star,
  StickyNote,
} from "lucide-react";

const AdminMessageCard = ({
  m,
  onUpdateStatus,
  onUpdateMeta,
  onDelete,
  onOpenReply,
}) => {
  const [note, setNote] = useState(m.note || "");
  const [savingNote, setSavingNote] = useState(false);

  const handleSaveNote = async () => {
    setSavingNote(true);
    await onUpdateMeta(m._id, { note });
    setSavingNote(false);
  };

  return (
    <div
      style={{
        padding: "16px",
        borderRadius: "12px",
        background: "var(--bg-surface)",
        border: `1px solid ${m.starred ? "var(--primary)" : "var(--border)"}`,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: "10px",
          flexWrap: "wrap",
          gap: "8px",
        }}
      >
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <button
              onClick={() => onUpdateMeta(m._id, { starred: !m.starred })}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: 0,
                color: m.starred ? "#F59E0B" : "var(--text-dim)",
              }}
              title="Toggle Starred"
            >
              <Star size={16} fill={m.starred ? "#F59E0B" : "none"} />
            </button>
            <span style={{ fontWeight: "600", fontSize: "0.95rem" }}>
              <User size={14} style={{ verticalAlign: "middle" }} /> {m.name}
            </span>
            <span className="badge">{m.status}</span>
          </div>
          <a
            href={`mailto:${m.email}`}
            style={{
              fontSize: "0.8rem",
              color: "var(--primary)",
              textDecoration: "none",
            }}
          >
            {m.email}
          </a>
        </div>
        <div
          style={{
            fontSize: "0.75rem",
            color: "var(--text-muted)",
            display: "flex",
            alignItems: "center",
            gap: "4px",
          }}
        >
          <Calendar size={13} /> {new Date(m.createdAt).toLocaleDateString()}{" "}
          {new Date(m.createdAt).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </div>
      </div>

      <p
        style={{ fontWeight: "600", fontSize: "0.88rem", marginBottom: "6px" }}
      >
        {m.subject}
      </p>
      <p
        style={{
          fontSize: "0.85rem",
          color: "var(--text-muted)",
          background: "var(--bg-elevated)",
          padding: "10px",
          borderRadius: "8px",
          whiteSpace: "pre-wrap",
          marginBottom: "10px",
        }}
      >
        {m.message}
      </p>

      <div
        style={{
          display: "flex",
          gap: "8px",
          alignItems: "center",
          marginBottom: "12px",
        }}
      >
        <StickyNote size={14} color="var(--text-dim)" />
        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Add private follow-up note..."
          className="form-input"
          style={{ padding: "6px 10px", fontSize: "0.8rem" }}
        />
        <button
          onClick={handleSaveNote}
          disabled={savingNote}
          className="btn btn-outline btn-sm"
        >
          {savingNote ? "Saving..." : "Save Note"}
        </button>
      </div>

      <div
        style={{
          display: "flex",
          gap: "8px",
          justifyContent: "flex-end",
          flexWrap: "wrap",
        }}
      >
        <button
          type="button"
          onClick={() => onOpenReply(m)}
          className="btn btn-outline btn-sm"
        >
          <Reply size={13} /> Reply
        </button>
        <a
          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(m.email)}&su=${encodeURIComponent("Re: " + m.subject)}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => onUpdateStatus(m._id, "replied")}
          className="btn btn-outline btn-sm"
        >
          <ExternalLink size={12} /> Gmail
        </a>
        {m.status !== "read" && (
          <button
            onClick={() => onUpdateStatus(m._id, "read")}
            className="btn btn-outline btn-sm"
          >
            <CheckCircle size={13} /> Mark Read
          </button>
        )}
        {m.status !== "replied" && (
          <button
            onClick={() => onUpdateStatus(m._id, "replied")}
            className="btn btn-outline btn-sm"
          >
            <Mail size={13} /> Mark Replied
          </button>
        )}
        <button
          onClick={() => onDelete(m._id)}
          style={{
            background: "rgba(239, 68, 68, 0.12)",
            color: "#EF4444",
            border: "none",
            borderRadius: "8px",
            padding: "6px 10px",
            cursor: "pointer",
          }}
          title="Delete"
        >
          <Trash2 size={13} />
        </button>
      </div>
    </div>
  );
};

export { AdminMessageCard };
export default AdminMessageCard;
