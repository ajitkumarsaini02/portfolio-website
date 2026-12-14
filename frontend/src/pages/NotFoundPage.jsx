import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft, AlertTriangle } from "lucide-react";

const NotFoundPage = ({ onBackToHome }) => {
  const attemptedPath = window.location.pathname;

  return (
    <section
      style={{
        minHeight: "82vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 24px",
        textAlign: "center",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="glass-card"
        style={{
          maxWidth: "480px",
          width: "100%",
          padding: "40px 28px",
          borderRadius: "20px",
        }}
      >
        <div
          style={{
            width: "56px",
            height: "56px",
            margin: "0 auto 18px",
            borderRadius: "14px",
            background: "var(--mp-accent-soft)",
            color: "var(--mp-accent)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <AlertTriangle size={26} />
        </div>

        <h1
          style={{
            fontSize: "3.25rem",
            fontWeight: "800",
            letterSpacing: "-0.04em",
            lineHeight: "1",
            marginBottom: "10px",
          }}
        >
          404<span style={{ color: "var(--mp-accent)" }}>.</span>
        </h1>

        <h2
          style={{
            fontSize: "1.2rem",
            fontWeight: "600",
            marginBottom: "10px",
          }}
        >
          Page Not Found
        </h2>

        <p
          style={{
            fontSize: "0.88rem",
            color: "var(--mp-text-secondary)",
            marginBottom: "24px",
            lineHeight: "1.6",
          }}
        >
          The route{" "}
          <code
            style={{
              color: "var(--mp-accent)",
              fontFamily: "var(--font-mono)",
            }}
          >
            {attemptedPath}
          </code>{" "}
          does not exist on this portfolio.
        </p>

        <button
          type="button"
          onClick={onBackToHome}
          className="mp-submit-btn"
          style={{ margin: "0 auto" }}
        >
          <ArrowLeft size={15} />
          <span>Back to Portfolio</span>
        </button>
      </motion.div>
    </section>
  );
};

export default NotFoundPage;
