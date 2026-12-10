import React from "react";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { usePortfolio } from "../../context/PortfolioContext";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Certifications", href: "/certifications" },
  { label: "Contact", href: "/contact" },
];

const MinimalFooter = () => {
  const { portfolio } = usePortfolio();
  const { personalInfo } = portfolio;

  const connectLinks = [
    { label: "GitHub", href: personalInfo.socials?.github },
    { label: "LinkedIn", href: personalInfo.socials?.linkedin },
    { label: "LeetCode", href: personalInfo.socials?.leetcode },
    { label: "CodeChef", href: personalInfo.socials?.codechef },
    { label: "Codeforces", href: personalInfo.socials?.codeforces },
    { label: "Email", href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personalInfo.email)}&su=Portfolio+Inquiry` },
  ].filter((item) => item.href);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="mp-footer">
      <div className="mp-container">
        <div className="mp-footer-grid">
          <div className="mp-footer-brand">
            <div className="mp-footer-brand-head">
              <span className="mp-nav-logo" aria-hidden="true">A</span>
              <span className="mp-footer-name">{personalInfo.name}</span>
            </div>
            <p className="mp-footer-bio">
              {personalInfo.role}. {personalInfo.tagline}
            </p>
          </div>

          <div>
            <h4 className="mp-footer-col-title">Navigation</h4>
            <ul className="mp-footer-links">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mp-footer-col-title">Connect</h4>
            <ul className="mp-footer-links">
              {connectLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight size={12} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mp-footer-inner">
          <p className="mp-footer-copy">
            &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </p>

          <div className="mp-footer-actions">
            <a
              href={personalInfo.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="mp-footer-pill"
            >
              <span>Resume</span>
              <ArrowUpRight size={13} />
            </a>
            <button type="button" onClick={scrollToTop} className="mp-footer-pill">
              <span>Back to top</span>
              <ArrowUp size={13} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default MinimalFooter;
