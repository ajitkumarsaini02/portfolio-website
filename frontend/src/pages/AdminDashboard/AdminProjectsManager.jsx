import React, { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

const INITIAL_PROJ = {
  title: "",
  badge: "Full-Stack",
  category: "fullstack",
  description: "",
  tech: "",
  github: "",
  demo: "",
};

const AdminProjectsManager = ({ projects, setProjects }) => {
  const [newProj, setNewProj] = useState(INITIAL_PROJ);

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
    setNewProj(INITIAL_PROJ);
  };

  return (
    <div
      className="glass-card"
      style={{ padding: "24px", borderRadius: "16px" }}
    >
      <h3
        style={{ fontSize: "1.05rem", fontWeight: "600", marginBottom: "14px" }}
      >
        Projects Manager ({projects.length})
      </h3>
      <div
        className="mp-cms-grid"
        style={{
          marginBottom: "18px",
          paddingBottom: "18px",
          borderBottom: "1px solid var(--mp-border)",
        }}
      >
        <div className="mp-cms-field">
          <label className="mp-cms-label">New Project Title</label>
          <input
            value={newProj.title}
            onChange={(e) =>
              setNewProj((p) => ({ ...p, title: e.target.value }))
            }
            placeholder="e.g. AI Resume Analyzer"
            className="form-input"
          />
        </div>
        <div className="mp-cms-field">
          <label className="mp-cms-label">Category</label>
          <select
            value={newProj.category}
            onChange={(e) =>
              setNewProj((p) => ({ ...p, category: e.target.value }))
            }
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
            onChange={(e) =>
              setNewProj((p) => ({ ...p, description: e.target.value }))
            }
            placeholder="Short description of what it does"
            className="form-input"
          />
        </div>
        <div className="mp-cms-field">
          <label className="mp-cms-label">Tech Stack (comma separated)</label>
          <input
            value={newProj.tech}
            onChange={(e) =>
              setNewProj((p) => ({ ...p, tech: e.target.value }))
            }
            placeholder="React, Node.js, MongoDB"
            className="form-input"
          />
        </div>
        <div className="mp-cms-field">
          <label className="mp-cms-label">GitHub / Demo URL</label>
          <div style={{ display: "flex", gap: "8px" }}>
            <input
              value={newProj.github}
              onChange={(e) =>
                setNewProj((p) => ({ ...p, github: e.target.value }))
              }
              placeholder="GitHub URL"
              className="form-input"
              style={{ flex: 1 }}
            />
            <button
              type="button"
              onClick={handleAddProject}
              className="btn btn-outline btn-sm"
            >
              <Plus size={14} /> Add
            </button>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {projects.map((p) => (
          <div key={p.id} className="mp-cms-item-row">
            <div>
              <div style={{ fontWeight: "600", fontSize: "0.9rem" }}>
                {p.title}
              </div>
              <div style={{ fontSize: "0.76rem", color: "var(--text-muted)" }}>
                {p.category} • {p.tech?.slice(0, 4).join(", ")}
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                setProjects((prev) => prev.filter((item) => item.id !== p.id))
              }
              className="btn btn-outline btn-sm"
              style={{
                color: "#f87171",
                borderColor: "rgba(248, 113, 113, 0.3)",
              }}
              title="Remove project"
            >
              <Trash2 size={13} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminProjectsManager;
