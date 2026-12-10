const sectionIds = [
  "hero",
  "about",
  "services",
  "projects",
  "experience",
  "certifications",
  "workflow",
  "faq",
  "contact",
];

const scrollToSection = (id) => {
  if (!id || id === "hero") {
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }
};

const resolveTargetId = (href) => {
  if (href.startsWith("#")) return href.slice(1);
  if (
    href.startsWith("/") &&
    href !== "/" &&
    !href.startsWith("/certificates") &&
    !href.startsWith("/certifications") &&
    !href.includes(".")
  ) {
    const potentialId = href.slice(1).toLowerCase();
    if (sectionIds.includes(potentialId)) return potentialId;
  }
  return null;
};

export { sectionIds, scrollToSection, resolveTargetId };
