import React, { useState, useEffect } from "react";
import { Save, CheckCircle2, AlertCircle, Database } from "lucide-react";
import AdminProjectsManager from "./AdminProjectsManager";
import AdminCertificationsManager from "./AdminCertificationsManager";

const AdminPortfolioEditor = ({ token, apiBase }) => {
  const [personal, setPersonal] = useState(null);
  const [projects, setProjects] = useState([]);
  const [certifications, setCertifications] = useState([]);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ type: "", text: "" });

  useEffect(() => {
    fetch(`${apiBase}/api/portfolio`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.success && data?.portfolio) {
          setPersonal(data.portfolio.personalInfo || {});
          setProjects(data.portfolio.projects || []);
          setCertifications(data.portfolio.certifications || []);
        }
      })
      .catch(() => {});
  }, [apiBase]);

  const handlePersonalChange = (e) =>
    setPersonal((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSaveToDb = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg({ type: "", text: "" });
    try {
      const res = await fetch(`${apiBase}/api/portfolio`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          personalInfo: personal,
          projects,
          certifications,
        }),
      });
      const data = await res.json().catch(() => null);
      setStatusMsg(
        res.ok && data?.success
          ? { type: "success", text: "Saved to MongoDB successfully!" }
          : { type: "error", text: data?.message || "Failed to save changes." },
      );
    } catch {
      setStatusMsg({ type: "error", text: "Network error while saving." });
    } finally {
      setSaving(false);
      setTimeout(() => setStatusMsg({ type: "", text: "" }), 5000);
    }
  };

  if (!personal) {
    return (
      <div
        className="glass-card"
        style={{ padding: "24px", borderRadius: "16px" }}
      >
        <p style={{ color: "var(--text-muted)" }}>
          Loading portfolio data from MongoDB...
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSaveToDb}
      style={{ display: "flex", flexDirection: "column", gap: "20px" }}
    >
      <div
        className="glass-card"
        style={{ padding: "24px", borderRadius: "16px" }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "18px",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <div>
            <h3
              style={{
                fontSize: "1.1rem",
                fontWeight: "600",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <Database size={16} color="var(--mp-accent)" /> Profile &amp;
              Contact CMS
            </h3>
            <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
              Changes saved here update MongoDB and reflect live across your
              portfolio.
            </p>
          </div>
          <button
            type="submit"
            className="btn btn-primary btn-sm"
            disabled={saving}
          >
            <Save size={14} /> {saving ? "Saving..." : "Save to MongoDB"}
          </button>
        </div>

        {statusMsg.text && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "10px 14px",
              borderRadius: "10px",
              marginBottom: "16px",
              fontSize: "0.84rem",
              background:
                statusMsg.type === "success"
                  ? "rgba(34, 197, 94, 0.12)"
                  : "rgba(239, 68, 68, 0.12)",
              color: statusMsg.type === "success" ? "#4ade80" : "#f87171",
              border: `1px solid ${statusMsg.type === "success" ? "rgba(34, 197, 94, 0.28)" : "rgba(239, 68, 68, 0.28)"}`,
            }}
          >
            {statusMsg.type === "success" ? (
              <CheckCircle2 size={15} />
            ) : (
              <AlertCircle size={15} />
            )}
            <span>{statusMsg.text}</span>
          </div>
        )}

        <div className="mp-cms-grid">
          <div className="mp-cms-field">
            <label className="mp-cms-label">Full Name</label>
            <input
              name="name"
              value={personal.name || ""}
              onChange={handlePersonalChange}
              className="form-input"
            />
          </div>
          <div className="mp-cms-field">
            <label className="mp-cms-label">Role Headline</label>
            <input
              name="role"
              value={personal.role || ""}
              onChange={handlePersonalChange}
              className="form-input"
            />
          </div>
          <div className="mp-cms-field mp-cms-field--full">
            <label className="mp-cms-label">Tagline</label>
            <input
              name="tagline"
              value={personal.tagline || ""}
              onChange={handlePersonalChange}
              className="form-input"
            />
          </div>
          <div className="mp-cms-field">
            <label className="mp-cms-label">Location</label>
            <input
              name="location"
              value={personal.location || ""}
              onChange={handlePersonalChange}
              className="form-input"
            />
          </div>
          <div className="mp-cms-field">
            <label className="mp-cms-label">CGPA</label>
            <input
              name="cgpa"
              value={personal.cgpa || ""}
              onChange={handlePersonalChange}
              className="form-input"
            />
          </div>
          <div className="mp-cms-field">
            <label className="mp-cms-label">Email</label>
            <input
              name="email"
              value={personal.email || ""}
              onChange={handlePersonalChange}
              className="form-input"
            />
          </div>
          <div className="mp-cms-field">
            <label className="mp-cms-label">Phone</label>
            <input
              name="phone"
              value={personal.phone || ""}
              onChange={handlePersonalChange}
              className="form-input"
            />
          </div>
        </div>
      </div>

      <AdminProjectsManager projects={projects} setProjects={setProjects} />
      <AdminCertificationsManager
        certifications={certifications}
        setCertifications={setCertifications}
      />
    </form>
  );
};

export default AdminPortfolioEditor;
