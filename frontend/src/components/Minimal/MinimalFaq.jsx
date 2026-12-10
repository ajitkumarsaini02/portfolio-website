import React, { useState } from "react";
import { motion } from "framer-motion";
import { HelpCircle } from "lucide-react";
import { faqs } from "../../data/milestonesData";

const ZIP_FAQS = [
  ...faqs,
  {
    q: "What kinds of projects are a good fit?",
    a: "Web products, SaaS dashboards, internal ERP tools, and focused front-end or full-stack MERN and Spring Boot applications.",
  },
  {
    q: "Can you work with our existing team?",
    a: "Yes. I collaborate smoothly with designers and engineers, follow your Git & code conventions, and work through clean, reviewable pull requests.",
  },
];

const MinimalFaq = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="mp-section">
      <motion.div
        className="mp-container"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mp-section-header">
          <div className="mp-pill-badge">
            <HelpCircle size={13} />
            <span>Common Questions</span>
          </div>
          <h2 className="mp-section-title">Before we open a new branch.</h2>
        </div>

        <div className="mp-faq-list">
          {ZIP_FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className="mp-faq-card">
                <button
                  type="button"
                  className="mp-faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                >
                  <span>{item.q}</span>
                  <span className="mp-faq-icon">{isOpen ? "[-]" : "[+]"}</span>
                </button>
                {isOpen && <p className="mp-faq-answer">{item.a}</p>}
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};

export default MinimalFaq;
