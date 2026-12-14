import React, { useEffect, useRef } from "react";
import { drawBackground3DScene } from "./drawScene";

const Background3D = ({ bgTheme = "dark" }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    )?.matches;
    let rafId = 0;
    let mouseX = 0,
      mouseY = 0,
      targetX = 0,
      targetY = 0,
      hoverBoost = 0;
    let angleY = 0.4,
      angleX = 0.25,
      velX = 0,
      velY = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMouseMove = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      velX += (nx - targetX) * 0.25;
      velY += (ny - targetY) * 0.25;
      targetX = nx;
      targetY = ny;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    const render = () => {
      const w = window.innerWidth,
        h = window.innerHeight;
      mouseX += (targetX - mouseX) * 0.08;
      mouseY += (targetY - mouseY) * 0.08;
      velX *= 0.92;
      velY *= 0.92;

      const cxNorm = w > 860 ? 0.24 : 0;
      const dist = Math.hypot(mouseX - cxNorm, mouseY);
      const isNear = dist < 0.26;
      hoverBoost += ((isNear ? 1 : 0) - hoverBoost) * 0.08;

      if (!reduced) {
        angleY += 0.002 + hoverBoost * 0.0055 + velX * 0.14;
        angleX += 0.001 + hoverBoost * 0.0025 + velY * 0.14;
      }

      drawBackground3DScene(ctx, {
        w,
        h,
        angleX,
        angleY,
        mouseX,
        mouseY,
        hoverBoost,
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
