import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  Sun,
  Moon,
  BarChart3,
  Database,
  MailCheck,
} from "lucide-react";

const FEATURES = [
  { icon: BarChart3, text: "Real-Time Visitor & Resume Analytics" },
  { icon: Database, text: "MongoDB Portfolio CMS Editor" },
  { icon: MailCheck, text: "Direct Recruiter Inquiry & Gmail Replies" },
];

const AdminLogin = ({
  onLogin,
  loading,
  error,
  onBackToHome,
  bgTheme = "dark",
  onToggleTheme,
}) => {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!password.trim()) return;
    onLogin(password);
  };

  return (
    <section className="mp-admin-login-shell">
      <div className="mp-admin-login-topbar">
        <button
          type="button"
          onClick={onBackToHome}
          className="mp-admin-login-brand"
        >
          <span className="mp-nav-brand-arrow">&gt;</span>
          <span>ajit.dev</span>
          <span className="mp-admin-login-tag">Admin</span>
        </button>

        <div className="mp-admin-login-top-actions">
          {onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              className="btn btn-outline btn-sm"
              aria-label="Toggle theme"
            >
              {bgTheme === "light" ? <Moon size={14} /> : <Sun size={14} />}
              {bgTheme === "light" ? "Dark" : "Light"}
            </button>
          )}
          <button
            type="button"
            onClick={onBackToHome}
            className="btn btn-outline btn-sm"
          >
            <ArrowLeft size={14} /> Portfolio
          </button>
        </div>
      </div>

      <div className="mp-admin-login-grid">
        <motion.div
          className="mp-admin-login-hero"
          initial={{ opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <span className="mp-admin-login-pill">SECURE PORTFOLIO CONSOLE</span>
          <h1 className="mp-admin-login-title">
            Manage. Analyze. <span>Respond.</span>
          </h1>
          <p className="mp-admin-login-sub">
            All your portfolio analytics, live CMS updates, uptime monitoring,
            and recruiter inquiries in one unified workspace.
          </p>

          <ul className="mp-admin-login-features">
            {FEATURES.map(({ icon: Icon, text }) => (
              <li key={text}>
                <span className="mp-admin-login-feat-icon">
                  <Icon size={15} />
                </span>
                <span>{text}</span>
              </li>
            ))}
          </ul>

          <p className="mp-admin-login-note">
            Built for ajit.dev &middot; Protected Admin Session
          </p>
        </motion.div>

        <motion.div
          className="mp-admin-login-card"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08 }}
        >
          <div className="mp-admin-login-card-head">
            <h2>Welcome Back</h2>
            <p>Sign in to access your portfolio console</p>
          </div>

          <form onSubmit={handleSubmit} className="mp-admin-login-form">
            <label htmlFor="admin-password" className="mp-cms-label">
              Admin Password
            </label>
            <div className="mp-admin-login-input-wrap">
              <Lock size={16} className="mp-admin-login-input-icon" />
              <input
                id="admin-password"
                name="password"
                type={showPassword ? "text" : "password"}
                className="form-input mp-admin-login-input"
                placeholder="Enter your security password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoFocus
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="mp-admin-login-eye"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>

            {error && <p className="mp-admin-login-error">{error}</p>}

            <button
              type="submit"
              className="mp-admin-login-submit"
              disabled={loading}
            >
              {loading ? (
                "Authenticating..."
              ) : (
                <>
                  <span>Unlock Dashboard</span>
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          <p className="mp-admin-login-foot">
            Protected by Bearer token authentication
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default AdminLogin;
