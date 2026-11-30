"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";

interface LogoRevealProps {
  onComplete: () => void;
}

export default function LogoReveal({ onComplete }: LogoRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shardsRef = useRef<SVGSVGElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const [skipped, setSkipped] = useState(false);

  const handleFinish = () => {
    if (skipped) return;
    setSkipped(true);
    if (containerRef.current) {
      gsap.to(containerRef.current, {
        opacity: 0,
        scale: 1.05,
        duration: 0.6,
        ease: "power2.inOut",
        onComplete,
      });
    } else {
      onComplete();
    }
  };

  useEffect(() => {
    // Esc key skip listener
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleFinish();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    const tl = gsap.timeline({
      onComplete: handleFinish,
    });

    if (containerRef.current && shardsRef.current && wordmarkRef.current) {
      // 1. Shards wipe in diagonally
      tl.fromTo(
        shardsRef.current.querySelectorAll(".shard-path"),
        {
          opacity: 0,
          scale: 0.7,
          transformOrigin: "center center",
          rotation: -15,
        },
        {
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "expo.out",
        }
      );

      // 2. Original Logo reveals smoothly with back-out ease and blur resolve
      tl.fromTo(
        wordmarkRef.current,
        {
          scale: 0.75,
          opacity: 0,
          y: 25,
          filter: "blur(8px)",
        },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: 0.85,
          ease: "back.out(1.4)",
        },
        "-=0.3"
      );

      // Hold brief moment before exit (~2.4s total)
      tl.to({}, { duration: 0.8 });
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      tl.kill();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#D2E023] overflow-hidden select-none"
      role="dialog"
      aria-label="Lushio Logo Intro"
    >
      {/* Background shard motif matching IMG_8474 */}
      <svg
        ref={shardsRef}
        viewBox="0 0 1000 1000"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          className="shard-path"
          d="M0,0 L600,0 L400,600 L0,300 Z"
          fill="#27B573"
          opacity="0.85"
        />
        <path
          className="shard-path"
          d="M400,0 L1000,0 L1000,700 L550,450 Z"
          fill="#1E9B5F"
          opacity="0.9"
        />
        <path
          className="shard-path"
          d="M0,450 L700,750 L200,1000 L0,1000 Z"
          fill="#177A4C"
          opacity="0.95"
        />
        <path
          className="shard-path"
          d="M550,600 L1000,350 L1000,1000 L450,1000 Z"
          fill="#07492A"
        />
        <path
          className="shard-path"
          d="M150,750 Q500,600 850,850 L750,1000 L100,1000 Z"
          fill="#042B18"
          opacity="0.75"
        />
      </svg>

      {/* Center Original Logo Lockup */}
      <div
        ref={wordmarkRef}
        className="relative z-10 flex flex-col items-center px-6 text-center will-change-transform"
      >
        <div className="relative">
          <Image
            src="/images/brand/lushio_logo_dark.png"
            alt="Lushio — Elevated Plant Care"
            width={520}
            height={235}
            priority
            className="w-72 sm:w-96 md:w-[460px] lg:w-[520px] h-auto object-contain filter drop-shadow-md select-none"
          />
        </div>
      </div>

      {/* Skip Controls */}
      <div className="absolute bottom-8 right-8 z-20 flex items-center gap-3">
        <span className="hidden sm:inline-block text-xs font-medium text-[#07492A]/60">
          Press ESC to skip
        </span>
        <button
          onClick={handleFinish}
          className="px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider text-[#07492A] bg-white/70 hover:bg-white transition-all backdrop-blur-md shadow-sm border border-[#07492A]/10 active:scale-95"
        >
          Skip Intro →
        </button>
      </div>
    </div>
  );
}
