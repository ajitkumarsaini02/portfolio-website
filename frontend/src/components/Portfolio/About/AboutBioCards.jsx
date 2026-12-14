import React from "react";

const AboutBioCards = ({ personalInfo, stats }) => {
  const lcSolved = stats?.leetcode?.totalSolved ?? 746;
  const lcRating = stats?.leetcode?.rating ?? 1750;

  return (
    <div className="mp-about-intro-grid">
      <div className="mp-about-intro-copy">
        <span className="mp-about-eyebrow">INTRODUCTION</span>
        <h3 className="mp-about-name">{personalInfo.name}</h3>
        <p className="mp-about-para">
          I&rsquo;m a pre-final (3rd year){" "}
          <strong>{personalInfo.degree}</strong> undergraduate (CGPA{" "}
          <strong>{personalInfo.cgpa}</strong>) at{" "}
          <strong>{personalInfo.college}</strong>, focused on engineering
          scalable <strong>MERN</strong> &amp; <strong>Spring Boot</strong> web
          applications with clean architecture.
        </p>
        <p className="mp-about-para">
          My flagship build is <strong>CodeTrack</strong> — a JWT-secured DSA
          tracker syncing 5 coding platforms in real time. I&rsquo;ve solved{" "}
          <strong>{lcSolved}+ LeetCode</strong> problems (Rating {lcRating}, 100
          Days Streak), reached <strong>2&#9733; on CodeChef</strong>, merged{" "}
          <strong>20+ PRs</strong> in <strong>GSSoC 2026</strong>, and am
          actively seeking <strong>Software Engineering Internships</strong>{" "}
          &amp; full-stack roles.
        </p>
      </div>

      <figure className="mp-about-portrait-frame">
        <div className="mp-about-portrait-box">
          <img
            src={personalInfo.photoPath}
            alt={personalInfo.name}
            className="mp-about-portrait-img"
            loading="lazy"
          />
        </div>
        <figcaption className="mp-about-portrait-caption">
          <span>PORTRAIT</span>
          <strong>{personalInfo.name.toUpperCase()}</strong>
        </figcaption>
      </figure>
    </div>
  );
};

export default AboutBioCards;
