import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Target, Rocket, MessageSquare, Monitor } from "lucide-react";

const SERVICES = [
  {
    title: "Quality Focus",
    description:
      "Clean, modular, and well-structured code that stays reliable and easy to maintain long after launch.",
    icon: Target,
  },
  {
    title: "Full-Stack Development",
    description:
      "End-to-end web applications built with React, Node.js, Express, MongoDB, and Spring Boot REST APIs.",
    icon: Rocket,
  },
  {
    title: "DSA & Problem Solving",
    description:
      "Strong algorithmic foundation (740+ LeetCode solved) for efficient data structures and fast backend logic.",
    icon: MessageSquare,
  },
  {
    title: "Responsive UI Design",
    description:
      "Accessible, responsive interfaces crafted with modern CSS and smooth interactions across all devices.",
    icon: Monitor,
  },
];

const MinimalServices = () => {
  return (
    <section id="services" className="mp-section">
      <motion.div
        className="mp-container"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mp-section-header">
          <div className="mp-pill-badge">
            <Sparkles size={13} />
            <span>What I Offer To Support Your Work</span>
          </div>
          <h2 className="mp-section-title">My Services</h2>
        </div>

        <div className="mp-services-list">
          {SERVICES.map(({ title, description, icon: Icon }) => (
            <div key={title} className="mp-service-card">
              <div className="mp-service-icon">
                <Icon size={19} />
              </div>
              <div>
                <h3 className="mp-service-title">{title}</h3>
                <p className="mp-service-desc">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default MinimalServices;
