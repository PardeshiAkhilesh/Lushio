"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ChevronLeft, ChevronRight, ShoppingBag, Check, X, ArrowUpRight, Sparkles } from "lucide-react";
import { PRODUCT_UNIVERSES } from "@/config/products";
import { useCart } from "@/context/CartContext";

interface HeroUniverseProps {
  activeUniverseIndex: number;
  onUniverseChange: (index: number) => void;
}

export default function HeroUniverse({
  activeUniverseIndex,
  onUniverseChange,
}: HeroUniverseProps) {
  const { addItem } = useCart();
  const currentUniverse = PRODUCT_UNIVERSES[activeUniverseIndex];

  // Selected size option per universe
  const [selectedOptionIndex, setSelectedOptionIndex] = useState(0);
  const [addedAnimation, setAddedAnimation] = useState(false);
  const [isSlidePanelOpen, setIsSlidePanelOpen] = useState(false);

  // Animation & DOM refs
  const heroCardRef = useRef<HTMLDivElement>(null);
  const bgCurrentRef = useRef<HTMLDivElement>(null);
  const bgNextRef = useRef<HTMLDivElement>(null);
  const oversizedTextRef = useRef<HTMLDivElement>(null);
  const productBottleRef = useRef<HTMLDivElement>(null);
  const ingredientsRef = useRef<HTMLDivElement>(null);
  const editorialCardRef = useRef<HTMLDivElement>(null);

  // Transition locking & drag tracking
  const isTransitioningRef = useRef(false);
  const dragStartXRef = useRef(0);
  const isDraggingRef = useRef(false);

  // Reset selected option on universe change
  useEffect(() => {
    setSelectedOptionIndex(0);
  }, [activeUniverseIndex]);

  // Master high-performance GPU transition between universes
  const goToUniverse = useCallback(
    (nextIndex: number, direction: "next" | "prev") => {
      if (isTransitioningRef.current || nextIndex === activeUniverseIndex) return;
      isTransitioningRef.current = true;

      const nextUniverse = PRODUCT_UNIVERSES[nextIndex];
      const dirMultiplier = direction === "next" ? 1 : -1;

      // 1. Prepare next background layer (GPU compositor slide)
      if (bgNextRef.current) {
        bgNextRef.current.style.background = nextUniverse.palette.bgGradient;
        gsap.set(bgNextRef.current, {
          xPercent: 100 * dirMultiplier,
          opacity: 1,
        });
      }

      const tl = gsap.timeline({
        defaults: { ease: "power2.out" },
        onComplete: () => {
          onUniverseChange(nextIndex);
          if (bgCurrentRef.current) {
            bgCurrentRef.current.style.background = nextUniverse.palette.bgGradient;
          }
          if (bgNextRef.current) {
            gsap.set(bgNextRef.current, { opacity: 0, xPercent: 0 });
          }
          isTransitioningRef.current = false;
        },
      });

      // Background slide
      if (bgNextRef.current) {
        tl.to(
          bgNextRef.current,
          {
            xPercent: 0,
            duration: 0.38,
            ease: "power2.out",
          },
          0
        );
      }

      // Outgoing elements (fast exit)
      if (productBottleRef.current) {
        tl.to(
          productBottleRef.current,
          {
            x: -140 * dirMultiplier,
            opacity: 0,
            scale: 0.94,
            duration: 0.18,
            ease: "power2.in",
          },
          0
        );
      }

      if (oversizedTextRef.current) {
        tl.to(
          oversizedTextRef.current,
          {
            x: -180 * dirMultiplier,
            opacity: 0,
            duration: 0.16,
          },
          0
        );
      }

      if (editorialCardRef.current) {
        tl.to(
          editorialCardRef.current,
          {
            x: -40 * dirMultiplier,
            opacity: 0,
            duration: 0.16,
          },
          0
        );
      }

      // Incoming elements entry
      tl.add(() => {
        if (productBottleRef.current) {
          gsap.set(productBottleRef.current, {
            x: 140 * dirMultiplier,
            scale: 0.94,
            opacity: 0,
          });
        }
        if (oversizedTextRef.current) {
          gsap.set(oversizedTextRef.current, {
            x: 180 * dirMultiplier,
            opacity: 0,
          });
        }
        if (editorialCardRef.current) {
          gsap.set(editorialCardRef.current, {
            x: 40 * dirMultiplier,
            opacity: 0,
          });
        }
      }, 0.19);

      if (productBottleRef.current) {
        tl.to(
          productBottleRef.current,
          {
            x: 0,
            scale: 1,
            opacity: 1,
            duration: 0.32,
            ease: "back.out(1.15)",
          },
          0.2
        );
      }

      if (oversizedTextRef.current) {
        tl.to(
          oversizedTextRef.current,
          {
            x: 0,
            opacity: 0.4,
            duration: 0.28,
          },
          0.22
        );
      }

      if (editorialCardRef.current) {
        tl.to(
          editorialCardRef.current,
          {
            x: 0,
            opacity: 1,
            duration: 0.28,
          },
          0.22
        );
      }
    },
    [activeUniverseIndex, onUniverseChange]
  );

  const handleNext = useCallback(() => {
    const next = (activeUniverseIndex + 1) % PRODUCT_UNIVERSES.length;
    goToUniverse(next, "next");
  }, [activeUniverseIndex, goToUniverse]);

  const handlePrev = useCallback(() => {
    const prev = (activeUniverseIndex - 1 + PRODUCT_UNIVERSES.length) % PRODUCT_UNIVERSES.length;
    goToUniverse(prev, "prev");
  }, [activeUniverseIndex, goToUniverse]);

  // Keyboard navigation (Left / Right Arrow) & ESC for drawer
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsSlidePanelOpen(false);
      }
      if (!isSlidePanelOpen) {
        if (e.key === "ArrowRight") handleNext();
        if (e.key === "ArrowLeft") handlePrev();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNext, handlePrev, isSlidePanelOpen]);

  // Pointer parallax (throttled for zero jank)
  const handleMouseMove = (e: React.MouseEvent) => {
    if (isTransitioningRef.current || !heroCardRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = heroCardRef.current.getBoundingClientRect();
    const nx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const ny = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);

    if (productBottleRef.current) {
      gsap.to(productBottleRef.current, {
        rotateY: nx * 5,
        rotateX: -ny * 4,
        x: nx * 8,
        y: ny * 5,
        duration: 0.5,
        ease: "power1.out",
        overwrite: "auto",
      });
    }

    if (ingredientsRef.current) {
      const items = ingredientsRef.current.querySelectorAll(".ingredient-layer");
      items.forEach((item) => {
        const speed = Number(item.getAttribute("data-speed") || 0.2);
        gsap.to(item, {
          x: nx * 25 * speed,
          y: ny * 20 * speed,
          duration: 0.6,
          ease: "power1.out",
          overwrite: "auto",
        });
      });
    }
  };

  // Drag / Swipe handlers
  const handleDragStart = (clientX: number) => {
    dragStartXRef.current = clientX;
    isDraggingRef.current = true;
  };

  const handleDragEnd = (clientX: number) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    const deltaX = clientX - dragStartXRef.current;
    const threshold = 40;

    if (deltaX < -threshold) {
      handleNext();
    } else if (deltaX > threshold) {
      handlePrev();
    }
  };

  // Scroll effect: oversized word fades out smoothly as user scrolls down
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (oversizedTextRef.current) {
        const progress = Math.min(Math.max(scrollY / 220, 0), 1);
        const opacity = 0.4 * (1 - progress);
        const scale = 1 - progress * 0.05;
        oversizedTextRef.current.style.opacity = `${opacity}`;
        oversizedTextRef.current.style.transform = `translate3d(0, ${scrollY * 0.08}px, 0) scale(${scale})`;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const activeOption = currentUniverse.options[selectedOptionIndex] || currentUniverse.options[0];

  const handleAddToCart = () => {
    addItem({
      id: `${currentUniverse.slug}-${activeOption.value}`,
      slug: currentUniverse.slug,
      name: currentUniverse.name,
      editorialTitle: currentUniverse.editorialTitle,
      optionLabel: activeOption.label,
      price: activeOption.price,
      originalPrice: activeOption.originalPrice,
      image: currentUniverse.image,
      category: currentUniverse.category,
      addOns: [],
    });
    setAddedAnimation(true);
    setTimeout(() => {
      setAddedAnimation(false);
      setIsSlidePanelOpen(false);
    }, 1200);
  };

  // Foliage / Bloom Switcher
  const isBloomUniverse = activeUniverseIndex === 5;
  const toggleUniverseMode = (mode: "foliage" | "bloom") => {
    if (mode === "foliage" && isBloomUniverse) {
      goToUniverse(0, "prev");
    } else if (mode === "bloom" && !isBloomUniverse) {
      goToUniverse(5, "next");
    }
  };

  return (
    <section className="relative w-full h-[calc(100dvh-4.5rem)] min-h-[460px] max-h-[820px] sm:h-[calc(100svh-5rem)] sm:min-h-[640px] sm:max-h-[960px] p-2 sm:p-5 md:p-6 bg-[#FFF4F1] flex flex-col justify-between select-none">
      {/* Outer Framed Rounded Panel with margin */}
      <div
        ref={heroCardRef}
        onMouseMove={handleMouseMove}
        onMouseDown={(e) => handleDragStart(e.clientX)}
        onMouseUp={(e) => handleDragEnd(e.clientX)}
        onTouchStart={(e) => handleDragStart(e.touches[0].clientX)}
        onTouchEnd={(e) => handleDragEnd(e.changedTouches[0].clientX)}
        className="relative w-full h-full rounded-[22px] sm:rounded-[36px] md:rounded-[44px] overflow-hidden flex flex-col justify-between shadow-floating cursor-grab active:cursor-grabbing border border-black/5"
      >
        {/* Background Layer 1: Base Universe Gradient */}
        <div
          ref={bgCurrentRef}
          className="absolute inset-0 w-full h-full transition-colors duration-500 will-change-transform z-0"
          style={{ background: currentUniverse.palette.bgGradient }}
        />

        {/* Background Layer 2: Incoming Slide Overlay (GPU accelerated compositor) */}
        <div
          ref={bgNextRef}
          className="absolute inset-0 w-full h-full pointer-events-none opacity-0 will-change-transform z-1"
        />

        {/* Background Layer 3: Radiant Ambient Light Aura Behind Bottle */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[580px] h-[300px] sm:h-[580px] rounded-full blur-[70px] sm:blur-[90px] pointer-events-none opacity-45 transition-colors duration-500 z-2"
          style={{ backgroundColor: currentUniverse.palette.mid }}
        />

        {/* 1. OVERSIZED PRODUCT WORD (NOVA, TERRA...) behind bottle spanning ~80% width with strong contrast */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden z-10">
          <div
            ref={oversizedTextRef}
            className="font-display font-black text-[22vw] sm:text-[20vw] md:text-[18vw] leading-none tracking-tighter text-white select-none whitespace-nowrap will-change-transform opacity-35 sm:opacity-40 drop-shadow-sm"
          >
            {currentUniverse.name}
          </div>
        </div>

        {/* 2. FLOATING BOTANICAL PARTICLES (Layered depth without performance-costly filters) */}
        <div ref={ingredientsRef} className="absolute inset-0 pointer-events-none z-15 overflow-hidden">
          {currentUniverse.ingredients.map((ing) => {
            const { rotate, ...posStyles } = ing.position;
            return (
              <div
                key={ing.id}
                data-speed={ing.parallaxSpeed}
                className="ingredient-layer absolute will-change-transform"
                style={{
                  ...posStyles,
                  transform: `rotate(${rotate}deg) scale(${ing.scale})`,
                  opacity: ing.opacity,
                  zIndex: ing.layer === "foreground" ? 28 : ing.layer === "middle" ? 22 : 12,
                }}
              >
                <div
                  className="animate-float-gentle"
                  style={{ animationDuration: `${ing.floatDuration}s` }}
                >
                  <Image
                    src={ing.src}
                    alt={ing.name}
                    width={130}
                    height={130}
                    className="object-contain filter drop-shadow-md max-w-[70px] sm:max-w-[130px] max-h-[70px] sm:max-h-[130px]"
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* 3. CENTER PRODUCT BOTTLE: Sits in top-middle on phones so it NEVER overlaps description */}
        <div className="absolute inset-x-0 top-12 sm:top-0 bottom-36 sm:bottom-0 flex items-center justify-center z-20 pointer-events-none">
          <div
            ref={productBottleRef}
            className="relative w-full max-w-[220px] sm:max-w-[420px] md:max-w-[540px] h-[78%] sm:h-[68%] md:h-[78%] flex items-center justify-center will-change-transform select-none"
            style={{
              perspective: "1200px",
              transformStyle: "preserve-3d",
            }}
          >
            {/* Soft Contact Floor Shadow */}
            <div className="absolute -bottom-3 sm:-bottom-6 left-1/2 -translate-x-1/2 w-32 sm:w-68 h-4 sm:h-7 bg-black/45 blur-xl rounded-full pointer-events-none" />

            <div className="animate-float-gentle relative w-full h-full flex items-center justify-center">
              <Image
                src={currentUniverse.image}
                alt={`${currentUniverse.name} bottle`}
                fill
                priority
                className="object-contain filter drop-shadow-[0_16px_30px_rgba(0,0,0,0.4)] sm:drop-shadow-[0_28px_45px_rgba(0,0,0,0.4)] pointer-events-auto"
                sizes="(max-width: 640px) 220px, (max-width: 768px) 420px, 540px"
              />
              {!currentUniverse.isSuppliedBottle && (
                <div className="absolute -bottom-2 sm:-bottom-3 left-1/2 -translate-x-1/2 px-2.5 sm:px-3 py-0.5 rounded-full bg-black/60 text-[8px] sm:text-[9px] font-semibold tracking-wider uppercase text-white/80 whitespace-nowrap border border-white/10">
                  Concept Packaging
                </div>
              )}
            </div>
          </div>
        </div>

        {/* --- TOP UI: Minimal Category Eyebrow & Universe Counter (Compact on Mobile, No 3-line wrap) --- */}
        <div className="relative z-30 flex items-center justify-between p-3 sm:p-6 md:p-8 pointer-events-auto gap-2">
          {/* Category Chip */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 bg-black/35 backdrop-blur-md px-2.5 sm:px-3.5 py-1.5 rounded-full border border-white/15 max-w-[65%] sm:max-w-none">
            <span className="w-2 h-2 rounded-full bg-[#D2E023] flex-shrink-0" />
            <span className="text-[10px] sm:text-xs font-bold tracking-widest uppercase text-white whitespace-nowrap">
              {currentUniverse.category}
            </span>
            <span className="hidden sm:inline text-white/40 text-xs">•</span>
            <span className="hidden sm:inline text-xs font-semibold tracking-wide text-white/80 whitespace-nowrap">
              {currentUniverse.editorialTitle}
            </span>
          </div>

          {/* 01 / 06 Universe Counter with dot indicators */}
          <div className="flex items-center gap-2 sm:gap-3 bg-black/35 backdrop-blur-md px-2.5 sm:px-3.5 py-1.5 rounded-full border border-white/15 flex-shrink-0">
            <div className="hidden xs:flex items-center gap-1 sm:gap-1.5">
              {PRODUCT_UNIVERSES.map((u, i) => (
                <button
                  key={u.id}
                  onClick={() => goToUniverse(i, i > activeUniverseIndex ? "next" : "prev")}
                  className={`transition-all rounded-full ${
                    i === activeUniverseIndex
                      ? "w-3 sm:w-4 h-1.5 bg-[#D2E023]"
                      : "w-1.5 h-1.5 bg-white/40 hover:bg-white"
                  }`}
                  aria-label={`Go to ${u.name}`}
                />
              ))}
            </div>
            <div className="font-mono text-xs tracking-wider text-white pl-1.5 xs:pl-2 xs:border-l xs:border-white/20">
              <span className="font-bold text-[#D2E023]">{currentUniverse.id}</span>
              <span className="text-white/40">/</span>
              <span className="text-white/70">06</span>
            </div>
          </div>
        </div>

        {/* --- LOWER CONTAINER: Editorial Description + Bottom Controls Stacked below bottle on mobile --- */}
        <div className="relative z-30 flex flex-col gap-2 sm:gap-3 p-3 sm:p-6 md:p-8 mt-auto pointer-events-auto">
          {/* Editorial Headline: Sits cleanly between bottle and buttons on mobile, left on desktop */}
          <div
            ref={editorialCardRef}
            className="w-full md:max-w-md pointer-events-none"
          >
            <p className="text-xs sm:text-base md:text-lg text-white/95 font-medium leading-snug drop-shadow-md text-center md:text-left bg-black/35 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none px-3 py-1.5 sm:px-4 sm:py-2 md:p-0 rounded-xl md:rounded-none border border-white/15 md:border-0 inline-block md:block max-w-sm sm:max-w-md mx-auto md:mx-0">
              {currentUniverse.editorialHeadline || currentUniverse.shortDescription}
            </p>
          </div>

          {/* Bottom Controls: CTA, Mode Switcher & Arrows */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 sm:gap-4 w-full">
            {/* Bottom Left: Lime CTA Pill with Demo Price — Guaranteed Single Line */}
            <button
              onClick={() => setIsSlidePanelOpen(true)}
              className="flex items-center justify-center gap-2 sm:gap-3 px-4 sm:px-8 py-2.5 sm:py-3.5 md:py-4 rounded-full bg-[#D2E023] hover:bg-white text-[#07492A] text-xs sm:text-sm font-black uppercase tracking-wider transition-all duration-300 shadow-xl active:scale-95 group whitespace-nowrap w-full sm:w-auto"
            >
              <span>Shop {currentUniverse.name}</span>
              <span className="text-[#07492A]/60 font-semibold">• ₹{activeOption.price}</span>
              <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 flex-shrink-0" />
            </button>

            {/* Bottom Right: Foliage/Bloom Switcher & Arrows */}
            <div className="flex items-center justify-between sm:justify-end gap-2 sm:gap-4">
              {/* Foliage / Bloom Capsule Switcher */}
              <div className="flex items-center p-0.5 sm:p-1 rounded-full bg-black/40 border border-white/15">
                <button
                  onClick={() => toggleUniverseMode("foliage")}
                  className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-semibold tracking-wider transition-all duration-300 ${
                    !isBloomUniverse
                      ? "bg-[#D2E023] text-[#07492A] shadow-md font-bold"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  Foliage
                </button>
                <button
                  onClick={() => toggleUniverseMode("bloom")}
                  className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-semibold tracking-wider transition-all duration-300 ${
                    isBloomUniverse
                      ? "bg-[#D2E023] text-[#07492A] shadow-md font-bold"
                      : "text-white/70 hover:text-white"
                  }`}
                >
                  Bloom
                </button>
              </div>

              {/* Prev / Next Arrows */}
              <div className="flex items-center gap-1.5">
                <button
                  onClick={handlePrev}
                  aria-label="Previous universe"
                  className="w-8 h-8 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-full bg-black/35 hover:bg-white/25 text-white flex items-center justify-center border border-white/15 transition-all active:scale-95 shadow-md flex-shrink-0"
                >
                  <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
                <button
                  onClick={handleNext}
                  aria-label="Next universe"
                  className="w-8 h-8 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-full bg-black/35 hover:bg-white/25 text-white flex items-center justify-center border border-white/15 transition-all active:scale-95 shadow-md flex-shrink-0"
                >
                  <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* --- SLIDE-UP PRODUCT PANEL (Opened by Lime CTA) --- */}
        {isSlidePanelOpen && (
          <div className="absolute inset-0 z-50 flex items-end justify-center pointer-events-auto">
            {/* Backdrop Dimmer */}
            <div
              onClick={() => setIsSlidePanelOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity animate-in fade-in duration-200"
            />

            {/* Slide-Up Panel Content */}
            <div
              className="relative w-full max-w-xl max-h-[85vh] overflow-y-auto bg-[#FFF4F1] text-[#07492A] rounded-t-[28px] sm:rounded-t-[40px] p-5 sm:p-8 shadow-2xl z-10 transition-transform animate-in slide-in-from-bottom duration-300"
            >
              {/* Header: Name & Close button */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <Image
                      src="/images/brand/lushio_logo_dark.png"
                      alt="Lushio"
                      width={90}
                      height={40}
                      className="h-5 w-auto object-contain"
                    />
                    <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full bg-[#07492A] text-white">
                      {currentUniverse.category}
                    </span>
                    <span className="text-xs text-[#07492A]/60 font-semibold">
                      {currentUniverse.id} / 06
                    </span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#07492A]">
                    {currentUniverse.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#07492A]/80 font-medium">
                    {currentUniverse.editorialTitle}
                  </p>
                </div>

                <button
                  onClick={() => setIsSlidePanelOpen(false)}
                  className="w-9 h-9 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center text-[#07492A] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Verified Product Copy */}
              <p className="text-xs sm:text-sm text-[#07492A]/85 leading-relaxed mb-5 font-normal">
                {currentUniverse.shortDescription}
              </p>

              {/* Size Selector */}
              <div className="mb-6">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#07492A]/60 block mb-2">
                  Select Size
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {currentUniverse.options.map((opt, i) => (
                    <button
                      key={opt.value}
                      onClick={() => setSelectedOptionIndex(i)}
                      className={`px-3 py-2.5 rounded-2xl text-xs font-semibold text-center transition-all ${
                        selectedOptionIndex === i
                          ? "bg-[#07492A] text-white shadow-md font-bold"
                          : "bg-white text-[#07492A] hover:bg-white/80 border border-black/5"
                      }`}
                    >
                      <div className="font-medium">{opt.label}</div>
                      <div className="text-[10px] opacity-80 mt-0.5">₹{opt.price}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Price & Add to Bag Action */}
              <div className="flex items-center justify-between pt-4 border-t border-black/10">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-[#07492A]/60">
                    Demo Price
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-2xl sm:text-3xl font-extrabold text-[#07492A]">
                      ₹{activeOption.price}
                    </span>
                    <span className="text-xs text-[#07492A]/40 line-through">
                      ₹{activeOption.originalPrice}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="flex items-center gap-2 px-6 sm:px-8 py-3.5 rounded-full bg-[#D2E023] hover:bg-[#c2cf20] text-[#07492A] text-xs sm:text-sm font-bold uppercase tracking-wider shadow-lg active:scale-95 transition-all"
                >
                  {addedAnimation ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Bag</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
