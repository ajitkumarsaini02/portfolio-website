import { Moon, Sun } from "lucide-react";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "certifications", label: "Certs" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
];

const SCROLL_SECTIONS = [
  "hero",
  "about",
  "services",
  "projects",
  "experience",
  "education",
  "certifications",
  "workflow",
  "faq",
  "contact",
];

const THEME_META = {
  dark: { label: "Dark", icon: Moon },
  light: { label: "Light", icon: Sun },
};

const getJumpOptions = ({
  navigateToSection,
  bgTheme,
  onCycleTheme,
  refreshStats,
  resumePath,
  setJumpOpen,
}) => [
  { label: "Home / Hero", action: () => navigateToSection("hero") },
  { label: "About & Tech Stack", action: () => navigateToSection("about") },
  { label: "Services", action: () => navigateToSection("services") },
  { label: "Projects", action: () => navigateToSection("projects") },
  { label: "Experience", action: () => navigateToSection("experience") },
  { label: "Education", action: () => navigateToSection("education") },
  {
    label: "Certifications",
    action: () => navigateToSection("certifications"),
  },
  { label: "Workflow & Process", action: () => navigateToSection("workflow") },
  { label: "FAQ", action: () => navigateToSection("faq") },
  { label: "Contact", action: () => navigateToSection("contact") },
  {
    label: `Switch Theme (${bgTheme === "dark" ? "Light" : "Dark"})`,
    action: () => {
      onCycleTheme?.();
      setJumpOpen(false);
    },
  },
  {
    label: "Refresh Live Stats",
    action: () => {
      refreshStats();
      setJumpOpen(false);
    },
  },
  {
    label: "Open Resume PDF",
    action: () => {
      window.open(resumePath, "_blank", "noopener,noreferrer");
      setJumpOpen(false);
    },
  },
];

export { API_BASE, NAV_ITEMS, SCROLL_SECTIONS, THEME_META, getJumpOptions };
