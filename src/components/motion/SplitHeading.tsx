"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface SplitHeadingProps {
  lines: string[];
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "div";
  delay?: number;
}

export default function SplitHeading({
  lines,
  className = "font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight",
  as: Component = "h2",
  delay = 0,
}: SplitHeadingProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || hasAnimated) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setHasAnimated(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const lineEls = el.querySelectorAll(".split-line-inner");
          gsap.fromTo(
            lineEls,
            { y: "115%", opacity: 0 },
            {
              y: "0%",
              opacity: 1,
              duration: 0.85,
              stagger: 0.12,
              delay,
              ease: "power3.out",
            }
          );
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAnimated, delay]);

  return (
    <Component ref={containerRef as any} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden leading-[1.12] pb-1">
          <span className="split-line-inner block will-change-transform">
            {line}
          </span>
        </span>
      ))}
    </Component>
  );
}
