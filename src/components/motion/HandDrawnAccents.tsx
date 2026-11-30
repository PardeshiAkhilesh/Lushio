"use client";

import React, { useEffect, useRef, useState } from "react";

export function LimeUnderline({ children }: { children: React.ReactNode }) {
  const pathRef = useRef<SVGPathElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.5 }
    );

    if (pathRef.current) {
      observer.observe(pathRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <span className="relative inline-block whitespace-nowrap">
      <span className="relative z-10">{children}</span>
      <svg
        className="absolute -bottom-2 sm:-bottom-3 left-0 w-full h-4 overflow-visible pointer-events-none"
        viewBox="0 0 200 16"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          ref={pathRef}
          d="M 2,10 C 50,3 120,15 198,7 C 150,14 70,6 20,12"
          stroke="#D2E023"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`path-draw ${isInView ? "path-drawn" : ""}`}
        />
      </svg>
    </span>
  );
}

export function SquiggleAccent({ className = "w-10 h-10 inline-block text-[#27B573]" }: { className?: string }) {
  const pathRef = useRef<SVGPathElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.4 }
    );

    if (pathRef.current) {
      observer.observe(pathRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        ref={pathRef}
        d="M 10,40 Q 25,10 40,40 T 70,40 Q 60,65 40,65 Q 20,65 30,45"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`path-draw ${isInView ? "path-drawn" : ""}`}
      />
    </svg>
  );
}

// 3-Stroke Radiating Burst from Voldog Reference Video (Frame 5)
export function RadiatingBurst({ className = "w-10 h-10 text-[#D2E023]" }: { className?: string }) {
  const [isInView, setIsInView] = useState(false);
  const rootRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.3 }
    );

    if (rootRef.current) {
      observer.observe(rootRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <svg
      ref={rootRef}
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block pointer-events-none ${className}`}
    >
      <path
        d="M 12,24 C 18,18 24,14 30,12"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        className={`path-draw ${isInView ? "path-drawn" : ""}`}
        style={{ transitionDelay: "0.1s" }}
      />
      <path
        d="M 22,38 C 30,30 38,24 46,20"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        className={`path-draw ${isInView ? "path-drawn" : ""}`}
        style={{ transitionDelay: "0.2s" }}
      />
      <path
        d="M 34,50 C 42,44 48,38 54,30"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        className={`path-draw ${isInView ? "path-drawn" : ""}`}
        style={{ transitionDelay: "0.3s" }}
      />
    </svg>
  );
}

// Directional Swoop Arrow from Voldog Reference Video (Frame 11)
export function DirectionalSwoopArrow({ className = "w-20 h-20 text-[#D93636]" }: { className?: string }) {
  const [isInView, setIsInView] = useState(false);
  const rootRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.3 }
    );

    if (rootRef.current) {
      observer.observe(rootRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <svg
      ref={rootRef}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none overflow-visible ${className}`}
    >
      <path
        d="M 15,25 C 20,8 60,5 65,35 C 70,60 85,75 80,85"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`path-draw ${isInView ? "path-drawn" : ""}`}
      />
      {/* Arrowhead */}
      <path
        d="M 68,75 L 80,85 L 88,72"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`path-draw ${isInView ? "path-drawn" : ""}`}
        style={{ transitionDelay: "0.4s" }}
      />
    </svg>
  );
}
