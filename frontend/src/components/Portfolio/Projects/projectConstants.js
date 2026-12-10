const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

const CATEGORY_LABELS = {
  fullstack: "Full-Stack",
  frontend: "Frontend",
  backend: "Backend / API",
  "ai-ml": "AI / ML",
  mobile: "Mobile App",
  "dsa-systems": "DSA / Systems",
  devops: "DevOps / Cloud",
  "open-source": "Open Source",
};

export { API_BASE, CATEGORY_LABELS };
