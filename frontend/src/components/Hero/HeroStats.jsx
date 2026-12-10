import React from "react";
import AnimatedCounter from "../AnimatedCounter";

const HeroStats = ({ liveData }) => {
  const kpis = [
    { label: "LeetCode Solved", value: liveData.leetcode.totalSolved, suffix: "+" },
    { label: "LeetCode Rating", value: liveData.leetcode.rating, suffix: "" },
    { label: "B.Tech CGPA", value: 8.48, isFloat: true, suffix: "/10" },
    { label: "CodeChef Rating", value: liveData.codechef.rating, suffix: "" },
  ];

  return (
    <>
      <div className="bento-card bento-hero-stats">
        {kpis.map((s, idx) => (
          <div key={idx} className="bento-stat-item">
            <span className="bento-stat-val"><AnimatedCounter value={s.value} suffix={s.suffix} isFloat={s.isFloat} /></span>
            <span className="bento-stat-lbl">{s.label}</span>
          </div>
        ))}
      </div>

      <div className="bento-card bento-hero-focus">
        <span className="bento-focus-label">Current Focus</span>
        <div className="bento-focus-title">MERN Architecture &amp; Competitive DSA</div>
        <p className="bento-focus-desc">HCLTech NASSCOM Intern • {liveData.github.pullRequests}+ merged PRs in GSSoC 2026.</p>
      </div>
    </>
  );
};

export { HeroStats };
export default HeroStats;
