import React, { useState, useEffect } from "react";
import { Save, Plus, Trash2, CheckCircle2, AlertCircle, Database } from "lucide-react";
import AdminCertificationsManager from "./AdminCertificationsManager";

const AdminPortfolioEditor = ({ token, apiBase }) => {
  const [personal, setPersonal] = useState(null);
  const [projects, setProjects] = useState([]);
  const [certifications, setCertifications] = useState([]);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ type: "", text: "" });
  const [newProj, setNewProj] = useState({
    title: "",
    badge: "Full-Stack",
    category: "fullstack",
    description: "",
    tech: "",
    github: "",
    demo: "",
  });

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

  const handlePersonalChange = (e) => {
    const { name, value } = e.target;
    setPersonal((prev) => ({ ...prev, [name]: value }));
  };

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
        body: JSON.stringify({ personalInfo: personal, projects, certifications }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.success) {
        setStatusMsg({ type: "success", text: "Saved to MongoDB successfully!" });
      } else {
        setStatusMsg({ type: "error", text: data?.message || "Failed to save changes." });
      }
    } catch {
      setStatusMsg({ type: "error", text: "Network error while saving." });
    } finally {
      setSaving(false);
      setTimeout(() => setStatusMsg({ type: "", text: "" }), 5000);
    }
  };

  const handleAddProject = () => {
    if (!newProj.title.trim() || !newProj.description.trim()) return;
    const item = {
      id: newProj.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      title: newProj.title.trim(),
      badge: newProj.badge.trim() || "Project",
      featured: false,
      category: newProj.category,
      icon: "Cpu",
      image: "/assets/projects/portfolio.png",
      description: newProj.description.trim(),
      bullets: [],
      tech: newProj.tech
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      links: {
        github: newProj.github.trim() || undefined,
        demo: newProj.demo.trim() || undefined,
      },
    };
    setProjects((prev) => [item, ...prev]);
    setNewProj({
      title: "",
      badge: "Full-Stack",
      category: "fullstack",
      description: "",
      tech: "",
      github: "",
      demo: "",
    });
  };

  const handleRemoveProject = (id) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  if (!personal) {
    return (
      <div className="glass-card" style={{ padding: "24px", borderRadius: "16px" }}>
        <p style={{ color: "var(--text-muted)" }}>Loading portfolio data from MongoDB...</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSaveToDb} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div className="glass-card" style={{ padding: "24px", borderRadius: "16px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px", flexWrap: "wrap", gap: "12px" }}>
          <div>
            <h3 style={{ fontSize: "1.1rem", fontWeight: "600", display: "flex", alignItems: "center", gap: "8px" }}>
              <Database size={16} color="var(--mp-accent)" /> Profile &amp; Contact CMS
            </h3>
            <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
              Changes saved here update MongoDB and reflect live across your portfolio.
            </p>
          </div>
          <button type="submit" className="btn btn-primary btn-sm" disabled={saving}>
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
              background: statusMsg.type === "success" ? "rgba(34, 197, 94, 0.12)" : "rgba(239, 68, 68, 0.12)",
              color: statusMsg.type === "success" ? "#4ade80" : "#f87171",
              border: `1px solid ${statusMsg.type === "success" ? "rgba(34, 197, 94, 0.28)" : "rgba(239, 68, 68, 0.28)"}`,
            }}
          >
            {statusMsg.type === "success" ? <CheckCircle2 size={15} /> : <AlertCircle size={15} />}
            <span>{statusMsg.text}</span>
          </div>
        )}

        <div className="mp-cms-grid">
          <div className="mp-cms-field">
            <label className="mp-cms-label">Full Name</label>
            <input name="name" value={personal.name || ""} onChange={handlePersonalChange} className="form-input" />
          </div>
          <div className="mp-cms-field">
            <label className="mp-cms-label">Role Headline</label>
            <input name="role" value={personal.role || ""} onChange={handlePersonalChange} className="form-input" />
          </div>
          <div className="mp-cms-field mp-cms-field--full">
            <label className="mp-cms-label">Tagline</label>
            <input name="tagline" value={personal.tagline || ""} onChange={handlePersonalChange} className="form-input" />
          </div>
          <div className="mp-cms-field">
            <label className="mp-cms-label">Location</label>
            <input name="location" value={personal.location || ""} onChange={handlePersonalChange} className="form-input" />
          </div>
          <div className="mp-cms-field">
            <label className="mp-cms-label">CGPA</label>
            <input name="cgpa" value={personal.cgpa || ""} onChange={handlePersonalChange} className="form-input" />
          </div>
          <div className="mp-cms-field">
            <label className="mp-cms-label">Email</label>
            <input name="email" value={personal.email || ""} onChange={handlePersonalChange} className="form-input" />
          </div>
          <div className="mp-cms-field">
            <label className="mp-cms-label">Phone</label>
            <input name="phone" value={personal.phone || ""} onChange={handlePersonalChange} className="form-input" />
          </div>
        </div>
      </div>

      <div className="glass-card" style={{ padding: "24px", borderRadius: "16px" }}>
        <h3 style={{ fontSize: "1.05rem", fontWeight: "600", marginBottom: "14px" }}>
          Projects Manager ({projects.length})
        </h3>

        <div className="mp-cms-grid" style={{ marginBottom: "18px", paddingBottom: "18px", borderBottom: "1px solid var(--mp-border)" }}>
          <div className="mp-cms-field">
            <label className="mp-cms-label">New Project Title</label>
            <input
              value={newProj.title}
              onChange={(e) => setNewProj((p) => ({ ...p, title: e.target.value }))}
              placeholder="e.g. AI Resume Analyzer"
              className="form-input"
            />
          </div>
          <div className="mp-cms-field">
            <label className="mp-cms-label">Category</label>
            <select
              value={newProj.category}
              onChange={(e) => setNewProj((p) => ({ ...p, category: e.target.value }))}
              className="form-input"
            >
              <option value="fullstack">Full-Stack</option>
              <option value="frontend">Frontend</option>
              <option value="backend">Backend / API</option>
              <option value="ai-ml">AI / ML</option>
              <option value="mobile">Mobile App</option>
              <option value="dsa-systems">DSA / Systems</option>
              <option value="devops">DevOps / Cloud</option>
              <option value="open-source">Open Source</option>
            </select>
          </div>
          <div className="mp-cms-field mp-cms-field--full">
            <label className="mp-cms-label">Description</label>
            <input
              value={newProj.description}
              onChange={(e) => setNewProj((p) => ({ ...p, description: e.target.value }))}
              placeholder="Short description of what it does"
              className="form-input"
            />
          </div>
          <div className="mp-cms-field">
            <label className="mp-cms-label">Tech Stack (comma separated)</label>
            <input
              value={newProj.tech}
              onChange={(e) => setNewProj((p) => ({ ...p, tech: e.target.value }))}
              placeholder="React, Node.js, MongoDB"
              className="form-input"
            />
          </div>
          <div className="mp-cms-field">
            <label className="mp-cms-label">GitHub / Demo URL</label>
            <div style={{ display: "flex", gap: "8px" }}>
              <input
                value={newProj.github}
                onChange={(e) => setNewProj((p) => ({ ...p, github: e.target.value }))}
                placeholder="GitHub URL"
                className="form-input"
                style={{ flex: 1 }}
              />
              <button type="button" onClick={handleAddProject} className="btn btn-outline btn-sm">
                <Plus size={14} /> Add
              </button>
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {projects.map((p) => (
            <div key={p.id} className="mp-cms-item-row">
              <div>
                <div style={{ fontWeight: "600", fontSize: "0.9rem" }}>{p.title}</div>
                <div style={{ fontSize: "0.76rem", color: "var(--text-muted)" }}>
                  {p.category} • {p.tech?.slice(0, 4).join(", ")}
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleRemoveProject(p.id)}
                className="btn btn-outline btn-sm"
                style={{ color: "#f87171", borderColor: "rgba(248, 113, 113, 0.3)" }}
                title="Remove project"
              >
                <Trash2 size={13} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <AdminCertificationsManager
        certifications={certifications}
        setCertifications={setCertifications}
      />
    </form>
  );
};

export default AdminPortfolioEditor;
