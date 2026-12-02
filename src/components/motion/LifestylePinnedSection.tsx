"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { LimeUnderline, SquiggleAccent, RadiatingBurst } from "./HandDrawnAccents";

export default function LifestylePinnedSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current || !overlayRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowH = window.innerHeight;

      // Track scroll progress within this pinned section
      const totalDist = rect.height - windowH;
      if (totalDist <= 0) return;
      const scrolled = -rect.top;
      const progress = Math.min(Math.max(scrolled / totalDist, 0), 1);

      // Deep green overlay builds up smoothly until it completely covers the image and matches the dark footer
      const overlayOpacity = Math.min(Math.max((progress - 0.2) / 0.8, 0), 1);
      overlayRef.current.style.opacity = `${overlayOpacity}`;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-[175vh] bg-[#07492A] clip-elliptical-bowl overflow-x-clip select-none text-white"
    >
      {/* Pinned Full-Bleed Photo with Arc Mask on Top */}
      <div className="sticky top-0 w-full h-screen overflow-hidden z-10 clip-elliptical-bowl">
        <Image
          src="/img/lifestyle.jpg"
          alt="Lushio Botanical Living Space"
          fill
          priority
          className="object-cover object-center filter brightness-[0.75]"
          sizes="100vw"
        />

        {/* Dynamic Deep-Green (#07492A) Overlay that fades in and matches the footer */}
        <div
          ref={overlayRef}
          className="absolute inset-0 w-full h-full bg-[#07492A] pointer-events-none transition-opacity duration-150 ease-out"
          style={{ opacity: 0 }}
        />

        {/* Ambient top & bottom gradients for maximum contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-[#07492A]/40 to-[#07492A] pointer-events-none" />
      </div>

      {/* Editorial Headline Scrolling Over the Pinned Photo (High contrast guaranteed on all screens) */}
      <div className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 -mt-[65vh] space-y-28 sm:space-y-48 pb-28 sm:pb-36">
        {/* Story Block 1 */}
        <div className="space-y-4 text-white drop-shadow-xl bg-[#07492A]/90 sm:bg-[#07492A]/80 backdrop-blur-md p-6 sm:p-12 rounded-[24px] sm:rounded-[32px] border border-white/15 shadow-2xl">
          <div className="flex items-center gap-2">
            <RadiatingBurst className="w-6 h-6 text-[#D2E023]" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#D2E023]">
              The Lushio Perspective
            </span>
            <SquiggleAccent className="w-6 h-6 text-[#D2E023]" />
          </div>
          <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.08] text-white [text-wrap:balance]">
            Living architecture for the <LimeUnderline>spaces we love</LimeUnderline>.
          </h2>
          <p className="text-white/90 font-normal text-sm sm:text-lg md:text-xl leading-relaxed max-w-2xl">
            Houseplants are living design. Feeding them should be deliberate and quiet — from tactile amber glass to cold-pressed seaweed extracts with zero chemical odor.
          </p>
        </div>

        {/* Story Block 2 */}
        <div className="space-y-4 text-white drop-shadow-xl bg-[#07492A]/90 sm:bg-[#07492A]/80 backdrop-blur-md p-6 sm:p-12 rounded-[24px] sm:rounded-[32px] border border-white/15 shadow-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D2E023]">
            Honest Formulas
          </span>
          <h3 className="font-display text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.1] text-white [text-wrap:balance]">
            Clean plant care. Zero false claims.
          </h3>
          <p className="text-white/90 font-normal text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl">
            Every bottle is ready to use. Formulated for container houseplants, aroids, and tropical foliage.
          </p>
        </div>
      </div>
    </section>
  );
}
