const personalInfo = {
  name: "Ajit Kumar Saini",
  role: "Full-Stack Developer (MERN) & Competitive Programmer",
  tagline:
    "Building scalable full-stack web applications & solving complex DSA challenges.",
  location: "Ghaziabad, Uttar Pradesh, India",
  college: "ABES Engineering College, Ghaziabad (AKTU)",
  degree: "B.Tech in Computer Science & Engineering",
  cgpa: "8.48 / 10",
  phone: "+91-9455599322",
  email: "ajitkumarsaini02@gmail.com",
  resumePath: "/assets/Ajit_Kumar_Saini_Resume.pdf",
  photoPath: "/assets/photo.png",
  socials: {
    github: "https://github.com/ajitkumarsaini02",
    linkedin: "https://www.linkedin.com/in/ajit-kumar-saini/",
    leetcode: "https://leetcode.com/u/ajitkumarsaini02",
    codechef: "https://www.codechef.com/users/ajitsaini94",
    codeforces: "https://codeforces.com/profile/ajitkumarsaini02",
    portfolio: "https://ajitkumarsaini.vercel.app/",
    geeksforgeeks:
      "https://www.geeksforgeeks.org/profile/ajitkumarsaini02?tab=activity",
  },
};

const education = [
  {
    degree: "Bachelor of Technology (B.Tech) – Computer Science & Engineering",
    institution: "ABES Engineering College, Ghaziabad (AKTU)",
    period: "2024 — Present",
    score: "Pre-final (3rd Year) • CGPA: 8.48 / 10",
    details:
      "Key focus on Full Stack Development, Data Structures & Algorithms, Database Systems, and Operating Systems.",
  },
  {
    degree: "Senior Secondary (Class 12 – UP Board)",
    institution: "Sushil Poswal Inter College, Amroha",
    period: "Completed Apr 2023",
    score: "Percentage: 77.4%",
    details: "Science stream with Mathematics, Physics, and Chemistry.",
  },
  {
    degree: "High School (Class 10 – UP Board)",
    institution: "L.F. Academy Inter College, Sambhal",
    period: "Completed Jul 2021",
    score: "Percentage: 79.16%",
    details:
      "Strong foundational academics with distinction in Science and Mathematics.",
  },
];

const experience = [
  {
    role: "Software Developer Intern",
    organization: "HCLTech (HCL Technologies & NASSCOM)",
    period: "Sep 2026 — Nov 2026",
    type: "Remote Internship",
    badge: "Enterprise ERP",
    github:
      "https://github.com/ajitkumarsaini02/retail-inventory-management-system",
    certificate: "/assets/certificates/hcltech-retail-inventory-internship.pdf",
    certificateId: "HCL-ABES-00453",
    points: [
      "Completed the remote HCLTECH NASSCOM FutureSkills Prime internship, engineering a full-stack Retail Inventory Management & Supply Chain ERP system.",
      "Architected robust Spring Boot RESTful APIs with stateless JWT Spring Security and granular Role-Based Access Control (Admin & Operator workspaces).",
      "Engineered multi-hub warehouse stock telemetry with real-time reorder threshold alerts, supplier procurement pipelines, and automated purchase order sync.",
      "Built high-performance, responsive frontend interface using React, TailwindCSS, and modern state management with instant Ctrl+K command palette.",
    ],
  },
  {
    role: "Open Source Contributor",
    organization: "GSSoC 2026 (GirlScript Summer of Code)",
    period: "2024 — Present",
    type: "Remote",
    badge: "Open Source",
    points: [
      "Submitted and successfully merged 20+ pull requests across open-source GitHub repositories in GSSoC 2026, resolving bugs and improving overall code quality.",
      "Implemented responsive UI features, dark mode toggling, DOM optimizations, and accessibility (a11y) improvements across 5+ repositories.",
      "Reduced reported issues by 30% by collaborating with maintainers on web performance improvements and modular JavaScript architecture.",
    ],
  },
];

export { personalInfo, education, experience };
