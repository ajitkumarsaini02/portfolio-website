import { useState, useEffect } from "react";

const ROLES = [
  "DSA & Competitive Programmer",
  "Full-Stack MERN Developer",
  "React.js & Spring Boot Engineer",
  "Open Source Contributor (GSSoC)",
];

const useTypewriter = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[roleIndex];
    let timeout;

    if (!deleting && typedText.length < current.length) {
      timeout = setTimeout(() => setTypedText(current.slice(0, typedText.length + 1)), 55);
    } else if (!deleting && typedText.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1600);
    } else if (deleting && typedText.length > 0) {
      timeout = setTimeout(() => setTypedText(current.slice(0, typedText.length - 1)), 32);
    } else {
      setDeleting(false);
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }

    return () => clearTimeout(timeout);
  }, [typedText, deleting, roleIndex]);

  return { typedText, activeRole: ROLES[roleIndex] };
};

export { useTypewriter };
