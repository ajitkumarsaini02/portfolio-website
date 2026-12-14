import React from "react";
import { motion } from "framer-motion";
import { Compass, Layers } from "lucide-react";

const USE_CASES = [
  {
    num: "01",
    title: "Your first product",
    desc: "A focused MVP with clear user flows, a maintainable foundation, and room to learn.",
  },
  {
    num: "02",
    title: "A faster experience",
    desc: "Audit the bottlenecks. Improve loading, interaction, accessibility, and the parts users notice.",
  },
  {
    num: "03",
    title: "A stronger system",
    desc: "Reusable UI, dependable APIs, and a release pipeline your team can understand.",
  },
];

const HOW_IT_WORKS = [
  {
    tag: "01 / DISCOVER",
    title: "Define the signal",
    desc: "Align on the goal, constraints, users, and what success should look like.",
  },
  {
    tag: "02 / DEVELOP",
    title: "Build in the open",
    desc: "Prototype early. Ship small slices. Review working software together.",
  },
  {
    tag: "03 / DELIVER",
    title: "Deploy with care",
    desc: "Test the important flows, document the system, and hand over a stable release.",
  },
];

const Workflow = () => {
  return (
    <section id="workflow" className="mp-section">
      <motion.div
        className="mp-container"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mp-section-header">
          <div className="mp-pill-badge">
            <Compass size={13} />
            <span>How We Build Together</span>
          </div>
          <h2 className="mp-section-title">What can we build together?</h2>
        </div>

        <div className="mp-grid-3" style={{ marginBottom: "48px" }}>
          {USE_CASES.map((item) => (
            <div key={item.num} className="mp-workflow-card">
              <span className="mp-workflow-num">{item.num}</span>
              <h3 className="mp-workflow-title">{item.title}</h3>
              <p className="mp-workflow-desc">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mp-section-header" style={{ marginBottom: "28px" }}>
          <div className="mp-pill-badge">
            <Layers size={13} />
            <span>Idea To Release</span>
          </div>
          <h2
            className="mp-section-title"
            style={{ fontSize: "clamp(1.5rem, 3vw, 1.9rem)" }}
          >
            A clear path from idea to release.
          </h2>
        </div>

        <div className="mp-grid-3">
          {HOW_IT_WORKS.map((item) => (
            <div key={item.tag} className="mp-workflow-card">
              <span className="mp-workflow-num">{item.tag}</span>
              <h3 className="mp-workflow-title">{item.title}</h3>
              <p className="mp-workflow-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Workflow;
