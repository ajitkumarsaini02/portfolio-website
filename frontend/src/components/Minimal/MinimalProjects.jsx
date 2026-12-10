import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, Github, ExternalLink, ArrowUpRight, X } from "lucide-react";
import { usePortfolio } from "../../context/PortfolioContext";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

const CATEGORY_LABELS = {
  fullstack: "Full-Stack",
  frontend: "Frontend",
  backend: "Backend / API",
  "ai-ml": "AI / ML",
  mobile: "Mobile App",
  "dsa-systems": "DSA / Systems",
  devops: "DevOps / Cloud",
  "open-source": "Open Source",
};

const MinimalProjects = () => {
  const { portfolio } = usePortfolio();
  const { projects: ALL_PROJECTS, personalInfo } = portfolio;
  const [filter, setFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);
  const [uptimeMap, setUptimeMap] = useState({});

  const FILTERS = [
    { id: "all", label: "All Projects" },
    ...Array.from(new Set(ALL_PROJECTS.map((p) => p.category).filter(Boolean))).map((cat) => ({
      id: cat,
      label: CATEGORY_LABELS[cat] || cat,
    })),
  ];

  useEffect(() => {
    fetch(`${API_BASE}/api/uptime`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.success && data?.projects) {
          setUptimeMap(data.projects);
        }
      })
      .catch(() => {});
  }, []);

  const visibleProjects =
    filter === "all"
      ? ALL_PROJECTS
      : ALL_PROJECTS.filter((p) => p.category === filter);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section id="projects" className="mp-section">
      <motion.div
        className="mp-container"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mp-section-header">
          <div className="mp-pill-badge">
            <Briefcase size={13} />
            <span>Explore My Latest Completed Projects</span>
          </div>
          <h2 className="mp-section-title">My Projects</h2>
        </div>

        <div className="mp-filter-row" role="tablist" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              className={`mp-filter-btn ${filter === f.id ? "active" : ""}`}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="mp-projects-list">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="mp-project-card mp-project-card--clickable"
              onClick={() => setSelectedProject(project)}
            >
              <div className="mp-project-thumb-wrap">
                <img
                  src={project.image}
                  alt={project.title}
                  className="mp-project-thumb"
                  loading="lazy"
                />
              </div>

              <div className="mp-project-body">
                <div className="mp-project-top">
                  <h3 className="mp-project-title">{project.title}</h3>
                  <div
                    className="mp-project-links"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {uptimeMap[project.id]?.status === "online" && (
                      <span className="mp-uptime-pill">
                        <span className="mp-uptime-dot" aria-hidden="true" />
                        Live • {uptimeMap[project.id].latencyMs}ms
                      </span>
                    )}
                    {project.links?.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mp-project-icon-link"
                        aria-label={`${project.title} GitHub repository`}
                        title="Source Code"
                      >
                        <Github size={14} />
                      </a>
                    )}
                    {project.links?.demo && (
                      <a
                        href={project.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mp-project-icon-link"
                        aria-label={`${project.title} live demo`}
                        title="Live Demo"
                      >
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>

                <p className="mp-project-desc">{project.description}</p>

                <div className="mp-project-tags">
                  {project.tech.slice(0, 4).map((tech) => (
                    <span key={tech} className="mp-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mp-section-cta">
          Want to see more projects?{" "}
          <a
            href={personalInfo.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="mp-accent-link"
          >
            <span>Visit my GitHub</span>
            <ArrowUpRight size={14} />
          </a>
        </p>
      </motion.div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="mp-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="mp-modal"
              role="dialog"
              aria-modal="true"
              aria-label={selectedProject.title}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="mp-modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                <X size={16} />
              </button>

              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="mp-modal-img"
              />

              <span className="mp-modal-badge">{selectedProject.badge}</span>
              <h3 className="mp-modal-title">{selectedProject.title}</h3>
              <p className="mp-modal-desc">{selectedProject.description}</p>

              {selectedProject.bullets?.length > 0 && (
                <ul className="mp-modal-bullets">
                  {selectedProject.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              )}

              <div className="mp-project-tags">
                {selectedProject.tech.map((t) => (
                  <span key={t} className="mp-tag">
                    {t}
                  </span>
                ))}
              </div>

              <div className="mp-modal-actions">
                {selectedProject.links?.demo && (
                  <a
                    href={selectedProject.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mp-modal-btn mp-modal-btn--primary"
                  >
                    <span>Live Demo</span>
                    <ExternalLink size={14} />
                  </a>
                )}
                {selectedProject.links?.github && (
                  <a
                    href={selectedProject.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mp-modal-btn mp-modal-btn--secondary"
                  >
                    <Github size={14} />
                    <span>Source Code</span>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default MinimalProjects;

