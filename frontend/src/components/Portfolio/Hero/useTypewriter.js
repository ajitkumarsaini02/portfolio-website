import { useState, useEffect } from "react";

const ROLES = [
  "a Full-Stack Developer",
  "a Software Engineer",
  "a Competitive Programmer",
  "an Open Source Contributor",
];

const useTypewriter = (intervalMs = 2800) => {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [intervalMs]);

  return { activeRole: ROLES[roleIndex] };
};

export { useTypewriter };
