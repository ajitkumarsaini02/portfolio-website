import React from "react";
import { GraduationCap, Code2, Rocket } from "lucide-react";

const AboutBioCards = ({ personalInfo, stats }) => {
  const lcSolved = stats?.leetcode?.totalSolved ?? 746;
  const lcRating = stats?.leetcode?.rating ?? 1750;

  return (
    <div className="mp-about-bento">
      <div className="mp-about-card">
        <div className="mp-about-kicker">
          <GraduationCap size={14} />
          <span>01 / BACKGROUND</span>
        </div>
        <p className="mp-about-card-copy">
          Pre-final (3rd year) <strong>{personalInfo.degree}</strong> undergraduate (CGPA{" "}
          <strong>{personalInfo.cgpa}</strong>) at <strong>{personalInfo.college}</strong>, building
          production-ready <strong>MERN</strong> &amp; <strong>Spring Boot</strong> applications.
        </p>
      </div>

      <div className="mp-about-card">
        <div className="mp-about-kicker">
          <Code2 size={14} />
          <span>02 / TRACK RECORD</span>
        </div>
        <p className="mp-about-card-copy">
          Built <strong>CodeTrack</strong> — a JWT-secured DSA tracker syncing 5 coding platforms.
          Solved <strong>{lcSolved}+ LeetCode</strong> problems (Rating {lcRating}, 100 Days Streak),{" "}
          <strong>2&#9733; on CodeChef</strong>, and <strong>20+ PRs</strong> in{" "}
          <strong>GSSoC 2026</strong>.
        </p>
      </div>

      <div className="mp-about-card mp-about-card--wide">
        <div className="mp-about-kicker">
          <Rocket size={14} />
          <span>03 / WHAT I&rsquo;M LOOKING FOR</span>
        </div>
        <p className="mp-about-card-copy">
          Actively seeking <strong>Software Engineering Internships</strong> and{" "}
          <strong>Full-Stack Developer</strong> roles to design and ship reliable, scalable web
          systems.
        </p>
      </div>
    </div>
  );
};

export default AboutBioCards;
