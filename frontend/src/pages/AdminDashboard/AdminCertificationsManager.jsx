import React, { useState } from "react";
import { Plus, Trash2, Award } from "lucide-react";

const INITIAL_CERT = {
  title: "",
  issuer: "",
  category: "Programming",
  issueDate: "",
  credentialId: "",
  verificationUrl: "",
  image: "",
  description: "",
};

const AdminCertificationsManager = ({ certifications, setCertifications }) => {
  const [newCert, setNewCert] = useState(INITIAL_CERT);

  const handleAddCert = () => {
    if (!newCert.title.trim() || !newCert.issuer.trim()) return;
    const item = {
      id: `${newCert.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now().toString(36)}`,
      title: newCert.title.trim(),
      issuer: newCert.issuer.trim(),
      category: newCert.category,
      issueDate:
        newCert.issueDate.trim() ||
        new Date().toLocaleDateString("en-GB", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }),
      duration: "Verified",
      credentialType:
        newCert.category === "Hackathon"
          ? "Certificate of Participation"
          : "Professional Certification",
      featured: true,
      image:
        newCert.image.trim() ||
        "/assets/certificates/hcltech-retail-inventory-internship.png",
      verificationUrl: newCert.verificationUrl.trim() || null,
      credentialId: newCert.credentialId.trim() || undefined,
      highlight: `${newCert.issuer.trim()} • ${newCert.category}`,
      skills: [],
      description:
        newCert.description.trim() ||
        `${newCert.title.trim()} issued by ${newCert.issuer.trim()}.`,
    };
    setCertifications((prev) => [item, ...prev]);
    setNewCert(INITIAL_CERT);
  };

  return (
    <div
      className="glass-card"
      style={{ padding: "24px", borderRadius: "16px", marginTop: "20px" }}
    >
      <h3
        style={{
          fontSize: "1.05rem",
          fontWeight: "600",
          marginBottom: "14px",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <Award size={17} style={{ color: "var(--mp-accent)" }} /> Certifications
        Manager ({certifications.length})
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
          <label className="mp-cms-label">Certificate Title</label>
          <input
            value={newCert.title}
            onChange={(e) =>
              setNewCert((c) => ({ ...c, title: e.target.value }))
            }
            placeholder="e.g. AWS Solutions Architect"
            className="form-input"
          />
        </div>
        <div className="mp-cms-field">
          <label className="mp-cms-label">Issuer / Organization</label>
          <input
            value={newCert.issuer}
            onChange={(e) =>
              setNewCert((c) => ({ ...c, issuer: e.target.value }))
            }
            placeholder="e.g. AWS Academy, NPTEL, Google"
            className="form-input"
          />
        </div>
        <div className="mp-cms-field">
          <label className="mp-cms-label">Category</label>
          <select
            value={newCert.category}
            onChange={(e) =>
              setNewCert((c) => ({ ...c, category: e.target.value }))
            }
            className="form-input"
          >
            <option value="Programming">Programming</option>
            <option value="AI & Cloud">AI &amp; Cloud</option>
            <option value="Data Analytics">Data Analytics</option>
            <option value="Web Development">Web Development</option>
            <option value="Hackathon">Hackathon</option>
          </select>
        </div>
        <div className="mp-cms-field">
          <label className="mp-cms-label">Issue Date</label>
          <input
            value={newCert.issueDate}
            onChange={(e) =>
              setNewCert((c) => ({ ...c, issueDate: e.target.value }))
            }
            placeholder="e.g. 10 December 2026"
            className="form-input"
          />
        </div>
        <div className="mp-cms-field">
          <label className="mp-cms-label">Certificate Image URL / Path</label>
          <input
            value={newCert.image}
            onChange={(e) =>
              setNewCert((c) => ({ ...c, image: e.target.value }))
            }
            placeholder="/assets/certificates/my-cert.png or https://..."
            className="form-input"
          />
        </div>
        <div className="mp-cms-field">
          <label className="mp-cms-label">Verification URL (optional)</label>
          <input
            value={newCert.verificationUrl}
            onChange={(e) =>
              setNewCert((c) => ({ ...c, verificationUrl: e.target.value }))
            }
            placeholder="https://www.credly.com/..."
            className="form-input"
          />
        </div>
        <div className="mp-cms-field mp-cms-field--full">
          <label className="mp-cms-label">
            Description &amp; Credential ID
          </label>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <input
              value={newCert.description}
              onChange={(e) =>
                setNewCert((c) => ({ ...c, description: e.target.value }))
              }
              placeholder="Short summary of the certification"
              className="form-input"
              style={{ flex: 2, minWidth: "200px" }}
            />
            <input
              value={newCert.credentialId}
              onChange={(e) =>
                setNewCert((c) => ({ ...c, credentialId: e.target.value }))
              }
              placeholder="Credential ID (optional)"
              className="form-input"
              style={{ flex: 1, minWidth: "140px" }}
            />
            <button
              type="button"
              onClick={handleAddCert}
              className="btn btn-outline btn-sm"
            >
              <Plus size={14} /> Add Cert
            </button>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {certifications.map((cert) => (
          <div key={cert.id} className="mp-cms-item-row">
            <div>
              <strong style={{ fontSize: "0.9rem" }}>{cert.title}</strong>
              <p
                style={{
                  fontSize: "0.78rem",
                  color: "var(--mp-text-muted)",
                  margin: "2px 0 0",
                }}
              >
                {cert.issuer} &middot; {cert.category} &middot; {cert.issueDate}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                setCertifications((prev) =>
                  prev.filter((c) => c.id !== cert.id),
                )
              }
              className="btn btn-outline btn-sm"
              style={{
                color: "#f87171",
                borderColor: "rgba(248, 113, 113, 0.3)",
              }}
              aria-label={`Remove ${cert.title}`}
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminCertificationsManager;
