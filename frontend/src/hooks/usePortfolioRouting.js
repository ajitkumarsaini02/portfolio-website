import { useState, useEffect } from "react";
import { sectionIds, scrollToSection, resolveTargetId } from "./routingUtils";

const normalizeRoute = (rawPath) => {
  const clean = (rawPath || "/").replace(/\/+$/, "").toLowerCase() || "/";
  if (clean === "/certificates" || clean === "/certifications")
    return "/certificates";
  if (clean === "/admin") return "/admin";
  if (clean === "/") return "/";
  const section = clean.slice(1);
  if (sectionIds.includes(section)) return "/";
  return "/404";
};

const usePortfolioRouting = () => {
  const [currentPath, setCurrentPath] = useState(() =>
    normalizeRoute(window.location.pathname),
  );

  useEffect(() => {
    const handlePopState = () => {
      const p = window.location.pathname;
      const next = normalizeRoute(p);
      setCurrentPath(next);
      if (next === "/") {
        scrollToSection(p.replace(/^\//, "").toLowerCase());
      }
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    const rawPath = window.location.hash
      ? window.location.hash.replace("#", "")
      : window.location.pathname.replace(/^\//, "");
    if (sectionIds.includes(rawPath.toLowerCase())) {
      setTimeout(() => scrollToSection(rawPath.toLowerCase()), 150);
    }

    const handleLinkClick = (e) => {
      const anchor = e.target.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href) return;

      const targetId = resolveTargetId(href);
      if (targetId) {
        e.preventDefault();
        window.history.pushState(
          {},
          "",
          targetId === "hero" ? "/" : `/${targetId}`,
        );
        setCurrentPath("/");
        scrollToSection(targetId);
      }
    };

    document.addEventListener("click", handleLinkClick);
    return () => document.removeEventListener("click", handleLinkClick);
  }, []);

  const navigateToCertificates = () => {
    window.history.pushState({}, "", "/certifications");
    setCurrentPath("/certificates");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navigateToHome = () => {
    window.history.pushState({}, "", "/");
    setCurrentPath("/");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return {
    currentPath,
    isCertificatesPage: currentPath === "/certificates",
    isAdminPage: currentPath === "/admin",
    isNotFound: currentPath === "/404",
    navigateToCertificates,
    navigateToHome,
  };
};

export { usePortfolioRouting, sectionIds };
export default usePortfolioRouting;
