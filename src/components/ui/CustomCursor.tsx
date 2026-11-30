"use client";

import React, { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only run on devices with a fine pointer (mouse/trackpad)
    if (typeof window === "undefined") return;
    if (window.matchMedia("(hover: none) and (pointer: coarse)").matches) {
      return;
    }

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = -100;
    let mouseY = -100;
    let dotX = -100;
    let dotY = -100;
    let ringX = -100;
    let ringY = -100;
    let lastX = 0;
    let lastY = 0;
    let isVisible = false;
    let isHovering = false;
    let isClicking = false;
    let animId: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!isVisible) {
        isVisible = true;
        dot.style.opacity = "1";
        ring.style.opacity = "0.45";
        dotX = mouseX;
        dotY = mouseY;
        ringX = mouseX;
        ringY = mouseY;
      }

      // Check if hovering interactive target
      const target = e.target as HTMLElement | null;
      if (target) {
        isHovering = !!target.closest("button, a, input, select, textarea, [role='button'], .cursor-pointer");
      }
    };

    const onMouseDown = () => {
      isClicking = true;
    };
    const onMouseUp = () => {
      isClicking = false;
    };
    const onMouseLeave = () => {
      isVisible = false;
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };

    // Render loop: 120fps/60fps hardware synchronized linear interpolation
    const tick = () => {
      if (isVisible) {
        // Dot tracks near-instantaneously with subtle smoothing
        dotX += (mouseX - dotX) * 0.75;
        dotY += (mouseY - dotY) * 0.75;

        // Ring follows with silky liquid lag
        ringX += (mouseX - ringX) * 0.2;
        ringY += (mouseY - ringY) * 0.2;

        // Velocity stretch for trailing halo
        const vx = mouseX - lastX;
        const vy = mouseY - lastY;
        const speed = Math.sqrt(vx * vx + vy * vy);
        const angle = Math.atan2(vy, vx) * (180 / Math.PI);

        const stretch = Math.min(1.4, 1 + speed * 0.015);
        const squash = Math.max(0.75, 1 - speed * 0.008);

        const dotScale = isClicking ? 0.75 : isHovering ? 1.45 : 1;
        const ringScale = isClicking ? 0.8 : isHovering ? 1.8 : 1;

        dot.style.transform = `translate3d(${dotX - 7}px, ${dotY - 7}px, 0) scale(${dotScale})`;
        ring.style.transform = `translate3d(${ringX - 18}px, ${ringY - 18}px, 0) rotate(${angle}deg) scale(${ringScale * stretch}, ${ringScale * squash})`;

        lastX = mouseX;
        lastY = mouseY;
      }
      animId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    document.addEventListener("mouseleave", onMouseLeave);

    animId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden select-none hidden md:block">
      {/* Smooth Trailing Follower Halo (Silky Liquid Lag) */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-9 h-9 rounded-full bg-[#FFE600] opacity-0 pointer-events-none will-change-transform blur-[1px] transition-opacity duration-200"
        style={{ transformOrigin: "center center" }}
      />
      {/* Moveable Vivid Yellow Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-3.5 h-3.5 rounded-full bg-[#FFD21F] border border-[#07492A]/40 shadow-[0_0_10px_rgba(255,210,31,0.9)] opacity-0 pointer-events-none will-change-transform transition-opacity duration-150"
      />
    </div>
  );
}
