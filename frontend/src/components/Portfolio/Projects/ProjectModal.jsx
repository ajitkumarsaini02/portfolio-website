import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, X } from "lucide-react";

const ProjectModal = ({ project, onClose }) => (
  <AnimatePresence>
    {project && (
      <motion.div
        className="mp-modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="mp-modal"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          initial={{ opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            className="mp-modal-close"
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={16} />
          </button>

          <img
            src={project.image}
            alt={project.title}
            className="mp-modal-img"
          />
          <span className="mp-modal-badge">{project.badge}</span>
          <h3 className="mp-modal-title">{project.title}</h3>
          <p className="mp-modal-desc">{project.description}</p>

          {project.bullets?.length > 0 && (
            <ul className="mp-modal-bullets">
              {project.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          )}

          <div className="mp-project-tags">
            {project.tech.map((t) => (
              <span key={t} className="mp-tag">
                {t}
              </span>
            ))}
          </div>

          <div className="mp-modal-actions">
            {project.links?.demo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="mp-modal-btn mp-modal-btn--primary"
              >
                <span>Live Demo</span>
                <ExternalLink size={14} />
              </a>
            )}
            {project.links?.github && (
              <a
                href={project.links.github}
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
);

export default ProjectModal;
