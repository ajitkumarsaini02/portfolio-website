import React, { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Send, Mail, Phone, MapPin, Copy, Check, ArrowUpRight } from "lucide-react";
import { useContactForm } from "../Contact/useContactForm";
import { usePortfolio } from "../../context/PortfolioContext";

const MinimalContact = () => {
  const { portfolio } = usePortfolio();
  const { personalInfo } = portfolio;
  const { formData, submitted, error, loading, handleChange, handleSubmit } = useContactForm();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard?.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore clipboard failure
    }
  };

  return (
    <section id="contact" className="mp-section">
      <motion.div
        className="mp-container"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mp-section-header">
          <div className="mp-pill-badge">
            <MessageCircle size={13} />
            <span>Have Questions Or Ideas? Let&rsquo;s Talk!</span>
          </div>
          <h2 className="mp-section-title">Your next build starts with a hello.</h2>
        </div>

        <div className="mp-contact-split">
          <div className="mp-contact-left-card">
            <h3 className="mp-contact-heading">Let&rsquo;s find the useful next step.</h3>
            <p className="mp-contact-copy">
              Open to software engineering internships, focused freelance work, and full-stack roles.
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
                onClick={handleCopyEmail}
                className="mp-hero-cta-secondary"
              >
                {copied ? <Check size={14} style={{ color: "#4ade80" }} /> : <Copy size={14} />}
                <span>{copied ? "Copied!" : "Copy email"}</span>
              </button>
            </div>

            <div className="mp-contact-meta-list">
              <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personalInfo.email)}&su=Portfolio+Inquiry`} target="_blank" rel="noopener noreferrer" className="mp-contact-info-item">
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

          <div className="mp-contact-card">
            <form className="mp-contact-form" onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="mp-input"
                autoComplete="name"
                required
                aria-label="Your name"
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="mp-input"
                autoComplete="email"
                required
                aria-label="Your email"
              />

              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Subject (e.g. Internship / Project Inquiry)"
                className="mp-input"
                aria-label="Subject"
              />

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Enter your message"
                className="mp-textarea"
                required
                aria-label="Your message"
              />

              <div className="mp-submit-row">
                <button type="submit" className="mp-submit-btn" disabled={loading}>
                  <span>{loading ? "Sending..." : "Send message"}</span>
                  <Send size={14} />
                </button>

                {submitted && (
                  <span className="mp-contact-status">
                    Message sent! I&rsquo;ll get back to you soon.
                  </span>
                )}
                {error && (
                  <span className="mp-contact-error" role="alert">
                    {error}
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default MinimalContact;
