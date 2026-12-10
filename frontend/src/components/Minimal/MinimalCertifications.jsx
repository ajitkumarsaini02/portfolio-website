import React, { useState } from "react";
import { motion } from "framer-motion";
import { Award, Calendar, Clock, ArrowUpRight } from "lucide-react";
import { usePortfolio } from "../../context/PortfolioContext";
import CertificateModal from "../CertificateModal";

const MinimalCertifications = () => {
  const { portfolio } = usePortfolio();
  const featuredCerts = portfolio.certifications;
  const [selectedCert, setSelectedCert] = useState(null);

  const handleViewAll = (e) => {
    e.preventDefault();
    window.history.pushState({}, "", "/certifications");
    window.dispatchEvent(new PopStateEvent("popstate"));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section id="certifications" className="mp-section">
      <motion.div
        className="mp-container"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mp-section-header">
          <div className="mp-pill-badge">
            <Award size={13} />
            <span>Verified Credentials &amp; Milestones</span>
          </div>
          <h2 className="mp-section-title">My Certifications</h2>
        </div>

        <div className="mp-posts-list">
          {featuredCerts.map((cert) => (
            <button
              key={cert.id}
              type="button"
              className="mp-post-card"
              onClick={() => setSelectedCert(cert)}
            >
              <div className="mp-post-thumb-wrap">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="mp-post-thumb"
                  loading="lazy"
                />
              </div>

              <div>
                <div className="mp-post-meta">
                  <span className="mp-post-cat">{cert.category}</span>
                  <span className="mp-post-meta-item">
                    <Calendar size={12} />
                    <span>{cert.issueDate}</span>
                  </span>
                  {cert.duration && (
                    <span className="mp-post-meta-item">
                      <Clock size={12} />
                      <span>{cert.duration}</span>
                    </span>
                  )}
                </div>

                <h3 className="mp-post-title">{cert.title}</h3>
                <p className="mp-post-desc">{cert.description}</p>
              </div>
            </button>
          ))}
        </div>

        <p className="mp-section-cta">
          For more credentials,{" "}
          <a
            href="/certifications"
            onClick={handleViewAll}
            className="mp-accent-link"
          >
            <span>view all Certifications</span>
            <ArrowUpRight size={14} />
          </a>
        </p>
      </motion.div>

      {selectedCert && (
        <CertificateModal
          certificate={selectedCert}
          onClose={() => setSelectedCert(null)}
        />
      )}
    </section>
  );
};

export default MinimalCertifications;
