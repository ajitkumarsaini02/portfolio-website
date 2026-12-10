import React from "react";
import { ExternalLink, Github, ShieldCheck } from "lucide-react";
import { useLiveStats } from "../../context/LiveStatsContext";
import { projects } from "../../data/portfolioData";
import { getFeaturedCertifications } from "../../data/certificatesData";
import RecruiterHeader from "./RecruiterHeader";
import RecruiterHighlights from "./RecruiterHighlights";

const RecruiterView = ({ onExit }) => {
  const { stats: liveData } = useLiveStats();
  const topProjects = projects.slice(0, 3);
  const topCerts = getFeaturedCertifications().slice(0, 4);

  return (
    <main className="recruiter-main">
      <div className="container recruiter-container">
        <RecruiterHeader onExit={onExit} />
        <RecruiterHighlights liveData={liveData} />

        <div className="recruiter-block">
          <h3 className="recruiter-section-heading">Top Production Projects</h3>
          <div className="recruiter-projects-grid">
            {topProjects.map((p) => (
              <div key={p.id} className="glass-card recruiter-project-card">
                <div className="recruiter-project-top">
                  <h4>{p.title}</h4>
                  <span className="badge badge-cyan">{p.category}</span>
                </div>
                <p className="recruiter-project-desc">{p.description}</p>
                <div className="recruiter-pill-row">
                  {p.tech.slice(0, 4).map((t) => (
                    <span key={t} className="tech-tag">{t}</span>
                  ))}
                </div>
                <div className="recruiter-project-links">
                  {p.links?.demo && (
                    <a href={p.links.demo} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
                      <ExternalLink size={14} /> Live Demo
                    </a>
                  )}
                  {p.links?.github && (
                    <a href={p.links.github} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">
                      <Github size={14} /> Source
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card recruiter-stack-card">
          <h3 className="recruiter-section-heading">
            <ShieldCheck size={17} /> Key Verified Credentials
          </h3>
          <div className="recruiter-certs-list">
            {topCerts.map((c) => (
              <div key={c.id} className="recruiter-cert-item">
                <strong>{c.title}</strong>
                <span>{c.issuer} • {c.issueDate}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};

export { RecruiterView };
export default RecruiterView;
