const skillCategories = [
  {
    category: "Web & Frontend",
    icon: "Layout",
    skills: [
      { name: "React.js", level: 92, tag: "Core" },
      { name: "JavaScript (ES6+)", level: 90, tag: "Language" },
      { name: "HTML5 & CSS3", level: 95, tag: "Structure" },
      { name: "DOM API & State", level: 88, tag: "Frontend" },
      { name: "Responsive UI & Animations", level: 92, tag: "Design" },
      { name: "LocalStorage & Web APIs", level: 90, tag: "Browser" },
    ],
  },
  {
    category: "Backend & Database",
    icon: "Server",
    skills: [
      { name: "Node.js", level: 86, tag: "Runtime" },
      { name: "Express.js", level: 88, tag: "Backend Framework" },
      { name: "MongoDB & Mongoose", level: 85, tag: "NoSQL DB" },
      { name: "RESTful API Design", level: 90, tag: "Architecture" },
      { name: "JWT & Bcrypt Auth", level: 88, tag: "Security" },
      { name: "MySQL", level: 84, tag: "Relational DB" },
    ],
  },
  {
    category: "Core Computer Science",
    icon: "Binary",
    skills: [
      {
        name: "Data Structures & Algorithms (DSA)",
        level: 92,
        tag: "Problem Solving",
      },
      { name: "Object-Oriented Programming (OOP)", level: 90, tag: "Paradigm" },
      { name: "Database Management Systems (DBMS)", level: 86, tag: "Data" },
      { name: "Operating Systems (OS)", level: 85, tag: "Core" },
      { name: "Computer Networks (CN)", level: 85, tag: "Core" },
    ],
  },
  {
    category: "Languages & Tools",
    icon: "Wrench",
    skills: [
      { name: "C++", level: 92, tag: "DSA & CP" },
      { name: "Java", level: 86, tag: "OOP" },
      { name: "Python", level: 82, tag: "Scripting" },
      { name: "C", level: 88, tag: "Low-level" },
      { name: "Git & GitHub", level: 92, tag: "VCS" },
      { name: "VS Code & Chrome DevTools", level: 94, tag: "Tooling" },
      { name: "Vite, Vercel, Render, Docker", level: 90, tag: "Deployment" },
    ],
  },
];

const codingProfiles = [
  {
    name: "LeetCode",
    handle: "@ajitkumarsaini02",
    stats: "746 Solved • Rating 1750",
    url: "https://leetcode.com/u/ajitkumarsaini02",
    icon: "Code",
  },
  {
    name: "GitHub",
    handle: "@ajitkumarsaini02",
    stats: "23 Repos • 20+ Merged PRs",
    url: "https://github.com/ajitkumarsaini02",
    icon: "GitBranch",
  },
  {
    name: "CodeChef",
    handle: "@ajitsaini94",
    stats: "2★ Coder • Rating 1525",
    url: "https://www.codechef.com/users/ajitsaini94",
    icon: "Crown",
  },
  {
    name: "Codeforces",
    handle: "@ajitkumarsaini02",
    stats: "Rating 1022 • 36 Solved",
    url: "https://codeforces.com/profile/ajitkumarsaini02",
    icon: "Terminal",
  },
  {
    name: "GeeksforGeeks",
    handle: "@ajitkumarsaini02",
    stats: "95 Solved • Active Practice",
    url: "https://www.geeksforgeeks.org/profile/ajitkumarsaini02?tab=activity",
    icon: "BookMarked",
  },
  {
    name: "LinkedIn",
    handle: "ajit-kumar-saini",
    stats: "Professional Network",
    url: "https://www.linkedin.com/in/ajit-kumar-saini/",
    icon: "Linkedin",
  },
];

export { skillCategories, codingProfiles };
