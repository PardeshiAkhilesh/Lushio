"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { LimeUnderline, SquiggleAccent, RadiatingBurst } from "./HandDrawnAccents";

export default function MultilayerParallax() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const fgRef = useRef<HTMLDivElement>(null);
  const midRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const bottleRef = useRef<HTMLDivElement>(null);
  const swooshRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const viewportH = window.innerHeight;

      // Only calculate when near or in viewport
      if (rect.top < viewportH && rect.bottom > 0) {
        const progress = (viewportH - rect.top) / (viewportH + rect.height);
        const delta = (progress - 0.5) * 180;

        // Foreground moves fastest
        if (fgRef.current) {
          fgRef.current.style.transform = `translate3d(0, ${delta * 1.3}px, 0)`;
        }
        // Middle layer moves moderate
        if (midRef.current) {
          midRef.current.style.transform = `translate3d(0, ${delta * 0.7}px, 0)`;
        }
        // Background moves gentle
        if (bgRef.current) {
          bgRef.current.style.transform = `translate3d(0, ${delta * 0.3}px, 0)`;
        }
        // Bottle subtle floating counter-motion
        if (bottleRef.current) {
          bottleRef.current.style.transform = `translate3d(0, ${delta * -0.35}px, 0) rotate(${delta * 0.02}deg)`;
        }
        // Lime swoosh dynamic slide
        if (swooshRef.current) {
          swooshRef.current.style.transform = `translate3d(${delta * 0.5}px, 0, 0) rotate(-14deg)`;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-28 sm:py-36 overflow-hidden bg-[#07492A] text-white clip-elliptical-bowl shadow-2xl"
    >
      {/* Diagonal Lime Swoosh behind product */}
      <div
        ref={swooshRef}
        className="absolute top-1/4 -left-1/4 w-[160%] h-44 sm:h-64 bg-[#D2E023] opacity-90 transform -rotate-12 pointer-events-none filter blur-[0.5px] shadow-2xl transition-transform ease-out duration-100 will-change-transform"
      />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16 items-center">
        {/* Editorial Text Left: Bold agency-grade typography, generous whitespace */}
        <div className="space-y-6 z-20">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D2E023]">
              Formulation
            </span>
            <SquiggleAccent className="w-6 h-6 text-[#D2E023]" />
            <RadiatingBurst className="w-6 h-6 text-[#D2E023]" />
          </div>

          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
            Crafted for <LimeUnderline>indoor foliage</LimeUnderline>.
          </h2>

          <p className="text-white/80 font-normal text-base sm:text-lg leading-relaxed max-w-lg">
            NOVA is a cold-pressed seaweed plant spray. Ready to use directly from the bottle, it delivers clean botanical nourishment with zero sticky residue and no chemical odor.
          </p>

          <div className="pt-4 flex flex-wrap items-center gap-6 text-sm text-white/90">
            <div className="flex items-center gap-2 font-medium">
              <span className="w-2 h-2 rounded-full bg-[#D2E023]" />
              <span>Ready to use spray</span>
            </div>
            <div className="flex items-center gap-2 font-medium">
              <span className="w-2 h-2 rounded-full bg-[#D2E023]" />
              <span>250 ml amber glass</span>
            </div>
          </div>
        </div>

        {/* 3D Multi-Layer Parallax Composition Right */}
        <div className="relative h-[440px] sm:h-[520px] flex items-center justify-center z-10">
          {/* Background Layer: Soft blurred particle */}
          <div
            ref={bgRef}
            className="absolute top-8 left-12 w-28 h-28 pointer-events-none will-change-transform opacity-70 filter blur-sm"
          >
            <Image
              src="/images/ingredients/droplet.png"
              alt="Mist Droplet"
              width={112}
              height={112}
              className="object-contain"
            />
          </div>

          {/* Middle Layer: Glossy leaf */}
          <div
            ref={midRef}
            className="absolute bottom-12 left-6 w-36 h-36 pointer-events-none will-change-transform opacity-90 drop-shadow-lg"
          >
            <Image
              src="/images/ingredients/nova_leaf.png"
              alt="Glossy Leaf"
              width={144}
              height={144}
              className="object-contain transform rotate-12"
            />
          </div>

          {/* Foreground Layer: Seaweed frond */}
          <div
            ref={fgRef}
            className="absolute top-10 right-4 sm:right-10 w-40 h-40 pointer-events-none will-change-transform z-30 drop-shadow-xl"
          >
            <Image
              src="/images/ingredients/nova_seaweed.png"
              alt="Cold-pressed seaweed"
              width={160}
              height={160}
              className="object-contain transform -rotate-15"
            />
          </div>

          {/* Center Product Bottle: High resolution cutout with contact shadow */}
          <div
            ref={bottleRef}
            className="relative w-64 sm:w-72 h-[380px] sm:h-[440px] flex items-center justify-center z-20 will-change-transform"
          >
            <div className="relative w-full h-full flex items-center justify-center">
              <Image
                src="/images/products/nova.png"
                alt="Lushio NOVA Amber Bottle"
                fill
                priority
                className="object-contain filter drop-shadow-[0_25px_35px_rgba(0,0,0,0.5)]"
                sizes="(max-width: 768px) 260px, 320px"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
