import React from "react";
import { Code2, Trophy, GitPullRequest, GraduationCap } from "lucide-react";

const RecruiterHighlights = ({ liveData }) => {
  const kpis = [
    { label: "DSA Problems Solved", value: `${liveData.totalSolvedAll}+`, sub: `${liveData.leetcode.totalSolved}+ on LeetCode`, icon: Code2 },
    { label: "LeetCode Rating", value: liveData.leetcode.rating, sub: `Peak ${liveData.leetcode.maxRating}`, icon: Trophy },
    { label: "GitHub Pull Requests", value: `${liveData.github.pullRequests}+`, sub: "GSSoC 2026 Contributor", icon: GitPullRequest },
    { label: "Academic Standing", value: "8.48", sub: "B.Tech CSE CGPA / 10", icon: GraduationCap },
  ];

  const coreStack = [
    "React.js", "Node.js", "Express.js", "MongoDB", "JavaScript (ES6+)",
    "C++", "Python", "REST APIs", "JWT Auth", "Tailwind / CSS3", "Git & GitHub",
  ];

  return (
    <>
      <div className="recruiter-kpi-grid">
        {kpis.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="glass-card recruiter-kpi-card">
              <div className="recruiter-kpi-icon">
                <Icon size={18} />
              </div>
              <div>
                <div className="recruiter-kpi-val">{item.value}</div>
                <div className="recruiter-kpi-label">{item.label}</div>
                <div className="recruiter-kpi-sub">{item.sub}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="glass-card recruiter-stack-card">
        <h3 className="recruiter-section-heading">Core Engineering Stack</h3>
        <div className="recruiter-pill-row">
          {coreStack.map((tech) => (
            <span key={tech} className="tech-tag">{tech}</span>
          ))}
        </div>
      </div>
    </>
  );
};

export { RecruiterHighlights };
export default RecruiterHighlights;
