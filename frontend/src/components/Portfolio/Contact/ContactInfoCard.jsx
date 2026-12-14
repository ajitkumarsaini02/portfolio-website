import React from "react";
import { Mail, Phone, MapPin, Copy, Check, ArrowUpRight } from "lucide-react";

const ContactInfoCard = ({ personalInfo, copied, onCopyEmail }) => (
  <div className="mp-contact-left-card">
    <h3 className="mp-contact-heading">
      Let&rsquo;s find the useful next step.
    </h3>
    <p className="mp-contact-copy">
      Open to software engineering internships, focused freelance work, and
      full-stack roles.
    </p>

    <div className="mp-contact-btn-row">
      <a
        href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personalInfo.email)}&su=${encodeURIComponent("Portfolio Inquiry")}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mp-hero-cta-primary"
      >
        <span>Send an email</span>
        <ArrowUpRight size={15} />
      </a>
      <button
        type="button"
        onClick={onCopyEmail}
        className="mp-hero-cta-secondary"
      >
        {copied ? (
          <Check size={14} style={{ color: "#4ade80" }} />
        ) : (
          <Copy size={14} />
        )}
        <span>{copied ? "Copied!" : "Copy email"}</span>
      </button>
    </div>

    <div className="mp-contact-meta-list">
      <a
        href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personalInfo.email)}&su=Portfolio+Inquiry`}
        target="_blank"
        rel="noopener noreferrer"
        className="mp-contact-info-item"
      >
        <Mail size={15} />
        <span>{personalInfo.email}</span>
      </a>
      <a href={`tel:${personalInfo.phone}`} className="mp-contact-info-item">
        <Phone size={15} />
        <span>{personalInfo.phone}</span>
      </a>
      <div className="mp-contact-info-item">
        <MapPin size={15} />
        <span>{personalInfo.location}</span>
      </div>
    </div>
  </div>
);

export default ContactInfoCard;
