import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Briefcase, ArrowUpRight } from "lucide-react";
import { usePortfolio } from "../../../context/PortfolioContext";
import { API_BASE, CATEGORY_LABELS } from "./projectConstants";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

const Projects = () => {
  const { portfolio } = usePortfolio();
  const { projects: ALL_PROJECTS, personalInfo } = portfolio;
  const [filter, setFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);
  const [uptimeMap, setUptimeMap] = useState({});

  const FILTERS = [
    { id: "all", label: "All Projects" },
    ...Array.from(
      new Set(ALL_PROJECTS.map((p) => p.category).filter(Boolean)),
    ).map((cat) => ({
      id: cat,
      label: CATEGORY_LABELS[cat] || cat,
    })),
  ];

  useEffect(() => {
    fetch(`${API_BASE}/api/uptime`)
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.success && data?.projects) setUptimeMap(data.projects);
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

        <div
          className="mp-filter-row"
          role="tablist"
          aria-label="Filter projects"
        >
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
            <ProjectCard
              key={project.id}
              project={project}
              uptime={uptimeMap[project.id]}
              onSelect={setSelectedProject}
            />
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

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

export default Projects;
