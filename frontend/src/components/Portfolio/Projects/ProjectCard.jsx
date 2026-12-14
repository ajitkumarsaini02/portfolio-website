import React from "react";
import { Github, ExternalLink } from "lucide-react";

const ProjectCard = ({ project, uptime, onSelect }) => (
  <article
    className="mp-project-card mp-project-card--clickable"
    onClick={() => onSelect(project)}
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
        <div className="mp-project-links" onClick={(e) => e.stopPropagation()}>
          {uptime?.status === "online" && (
            <span className="mp-uptime-pill">
              <span className="mp-uptime-dot" aria-hidden="true" />
              Live • {uptime.latencyMs}ms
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
);

export default ProjectCard;
