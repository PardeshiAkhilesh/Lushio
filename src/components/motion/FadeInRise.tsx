"use client";

import React, { useEffect, useRef, useState } from "react";

interface FadeInRiseProps {
  children: React.ReactNode;
  delay?: number; // delay in seconds
  direction?: "up" | "down" | "none";
  className?: string;
}

export default function FadeInRise({
  children,
  delay = 0,
  direction = "up",
  className = "",
}: FadeInRiseProps) {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (domRef.current) observer.unobserve(domRef.current);
        }
      },
      { threshold: 0.15 }
    );

    if (domRef.current) {
      observer.observe(domRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const transformStyle = isVisible
    ? "translate3d(0, 0, 0)"
    : direction === "up"
    ? "translate3d(0, 32px, 0)"
    : direction === "down"
    ? "translate3d(0, -32px, 0)"
    : "translate3d(0, 0, 0)";

  return (
    <div
      ref={domRef}
      className={`will-change-transform ${className}`}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: transformStyle,
        transition: `opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}
