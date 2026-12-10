import React from "react";
import { FileDown, Mail, ArrowLeft, MapPin, GraduationCap, Sparkles } from "lucide-react";
import { personalInfo } from "../../data/portfolioData";
import { trackResumeDownload } from "../../hooks/useAnalyticsTracker";

const RecruiterHeader = ({ onExit }) => {
  return (
    <div className="glass-card recruiter-hero-card">
      <div className="recruiter-top-bar">
        <span className="section-eyebrow" style={{ marginBottom: 0 }}>
          <Sparkles size={14} /> Recruiter Fast-Track
        </span>
        <button onClick={onExit} className="btn btn-outline btn-sm">
          <ArrowLeft size={15} /> Full Portfolio
        </button>
      </div>

      <div className="recruiter-identity">
        <div>
          <h1 className="recruiter-name">{personalInfo.name}</h1>
          <p className="recruiter-role">{personalInfo.role}</p>
          <div className="recruiter-meta">
            <span><GraduationCap size={15} /> B.Tech CSE • 8.48 CGPA (ABESEC)</span>
            <span><MapPin size={15} /> Ghaziabad, India (Hybrid / Remote)</span>
          </div>
        </div>

        <div className="recruiter-cta-group">
          <a
            href={personalInfo.resumePath}
            download="Ajit_Kumar_Saini_Resume.pdf"
            onClick={() => trackResumeDownload("recruiter_mode")}
            className="btn btn-primary"
          >
            <FileDown size={17} /> Download Resume
          </a>
          <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personalInfo.email)}&su=Portfolio+Inquiry`} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            <Mail size={17} /> {personalInfo.email}
          </a>
        </div>
      </div>
    </div>
  );
};

export { RecruiterHeader };
export default RecruiterHeader;
