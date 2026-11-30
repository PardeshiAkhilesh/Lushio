"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CurvedMarquee() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textPathRef = useRef<SVGTextPathElement>(null);
  const ribbonBgRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    let scrollPos = 0;
    const handleScroll = () => {
      scrollPos = window.scrollY;
      if (textPathRef.current) {
        // Move text along the path based on scroll
        const offset = (scrollPos * 0.45) % 800;
        textPathRef.current.setAttribute("startOffset", `${-offset}px`);
      }
      if (containerRef.current) {
        // Gentle tilt sweep
        const skew = Math.sin(scrollPos * 0.002) * 1.5;
        containerRef.current.style.transform = `skewY(${skew}deg)`;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const marqueeText =
    " * LUSHIO * Elevated Plant Care * LUSHIO * Elevated Plant Care * LUSHIO * Elevated Plant Care * LUSHIO * Elevated Plant Care * LUSHIO * Elevated Plant Care * LUSHIO * Elevated Plant Care * ";

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden py-6 sm:py-10 select-none will-change-transform z-20"
      aria-hidden="true"
    >
      <div className="w-[120%] -ml-[10%] relative h-28 sm:h-36">
        <svg
          viewBox="0 0 1600 240"
          className="w-full h-full overflow-visible"
          preserveAspectRatio="none"
        >
          <defs>
            {/* The sweeping arc curve */}
            <path
              id="marquee-ribbon-path"
              d="M -100,160 Q 800,20 1700,160"
              fill="none"
            />
            {/* Ribbon stroke outline / fill path */}
            <path
              id="ribbon-band"
              d="M -100,220 Q 800,80 1700,220 L 1700,100 Q 800,-40 -100,100 Z"
            />
          </defs>

          {/* Thick Lime Ribbon Band */}
          <path
            ref={ribbonBgRef}
            d="M -100,220 Q 800,80 1700,220 L 1700,100 Q 800,-40 -100,100 Z"
            fill="#D2E023"
            className="filter drop-shadow-md"
          />

          {/* Top highlight line */}
          <path
            d="M -100,100 Q 800,-40 1700,100"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3"
            opacity="0.4"
          />

          {/* Text running on the SVG textPath */}
          <text className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl fill-[#07492A] uppercase tracking-[0.15em]">
            <textPath
              ref={textPathRef}
              href="#marquee-ribbon-path"
              startOffset="0px"
            >
              {marqueeText}
            </textPath>
          </text>
        </svg>
      </div>
    </div>
  );
}
