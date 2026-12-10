import React, { useEffect, useRef } from "react";
import { drawBackground3DScene } from "./drawScene";

const Background3D = ({ bgTheme = "dark" }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    let rafId = 0;
    let mouseX = 0, mouseY = 0, targetX = 0, targetY = 0;
    let angleY = 0.4, angleX = 0.25;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMouseMove = (e) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 0.45;
      targetY = (e.clientY / window.innerHeight - 0.5) * 0.45;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    const render = () => {
      mouseX += (targetX - mouseX) * 0.04;
      mouseY += (targetY - mouseY) * 0.04;
      if (!reduced) {
        angleY += 0.0022;
        angleX += 0.0011;
      }
      drawBackground3DScene(ctx, {
        w: window.innerWidth,
        h: window.innerHeight,
        angleX,
        angleY,
        mouseX,
        mouseY,
        isLight: bgTheme === "light",
      });
      if (!reduced) rafId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, [bgTheme]);

  return <canvas ref={canvasRef} className="mp-bg-3d" aria-hidden="true" />;
};

export default Background3D;
