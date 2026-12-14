import { useEffect } from "react";
import { SCROLL_SECTIONS } from "./navConfig";

const useNavbarEffects = ({ setScrolled, setActive, setJumpOpen }) => {
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 240;
      for (const sectionId of SCROLL_SECTIONS) {
        const el = document.getElementById(sectionId);
        if (
          el &&
          scrollPos >= el.offsetTop &&
          scrollPos < el.offsetTop + el.offsetHeight
        ) {
          setActive(
            sectionId === "services"
              ? "about"
              : sectionId === "workflow"
                ? "certifications"
                : sectionId,
          );
          const targetPath = sectionId === "hero" ? "/" : `/${sectionId}`;
          if (window.location.pathname !== targetPath)
            window.history.replaceState(null, "", targetPath);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [setScrolled, setActive]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setJumpOpen((prev) => !prev);
      } else if (e.key === "Escape") setJumpOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setJumpOpen]);
};

export { useNavbarEffects };
