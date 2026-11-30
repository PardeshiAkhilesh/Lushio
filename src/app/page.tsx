"use client";

import React, { useState, useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LogoReveal from "@/components/brand/LogoReveal";
import CustomCursor from "@/components/ui/CustomCursor";
import Header from "@/components/layout/Header";
import HeroUniverse from "@/components/hero/HeroUniverse";
import CurvedMarquee from "@/components/motion/CurvedMarquee";
import MultilayerParallax from "@/components/motion/MultilayerParallax";
import ProductCatalog from "@/components/shop/ProductCatalog";
import WhatsInsideSection from "@/components/editorial/WhatsInsideSection";
import LifestylePinnedSection from "@/components/motion/LifestylePinnedSection";
import FaqSection from "@/components/editorial/FaqSection";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/shop/CartDrawer";
import DemoCheckoutModal from "@/components/shop/DemoCheckoutModal";
import { ProductCategory } from "@/types/product";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function HomePage() {
  const [showLogoReveal, setShowLogoReveal] = useState(true);
  const [activeUniverseIndex, setActiveUniverseIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState<ProductCategory | "All">("All");

  // Initialize Lenis Smooth Scrolling & GSAP Ticker synchronization
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    // ScrollTrigger scrub for stacked curved section transitions (Step 2)
    const sections = document.querySelectorAll<HTMLElement>(".scrub-stacked-section");
    const ctx = gsap.context(() => {
      sections.forEach((sec) => {
        gsap.fromTo(
          sec,
          { y: 60 },
          {
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: sec,
              start: "top bottom",
              end: "top 30%",
              scrub: 0.6,
            },
          }
        );
      });
    });

    return () => {
      ctx.revert();
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
    };
  }, []);

  const handleSelectUniverse = (index: number) => {
    setActiveUniverseIndex(index);
  };

  const handleSelectCategory = (cat: ProductCategory | "All") => {
    setActiveCategory(cat);
  };

  return (
    <main className="relative min-h-screen bg-[#FFF4F1] overflow-x-hidden selection:bg-[#D2E023] selection:text-[#07492A] pt-16 sm:pt-20 md:pt-28 lg:pt-32">
      {/* 1. Skippable Logo Reveal Intro */}
      {showLogoReveal && (
        <LogoReveal onComplete={() => setShowLogoReveal(false)} />
      )}

      {/* 2. Custom Cursor: Small lime dot + lagging velocity blob (gsap.quickTo) */}
      <CustomCursor />

      {/* 3. Sticky Frosted Header (Hidden during loading screen, appears seamlessly after) */}
      {!showLogoReveal && (
        <Header
          onSelectCategory={handleSelectCategory}
          onSelectUniverse={handleSelectUniverse}
        />
      )}

      {/* 4. STEP 1 HERO: Full viewport (100svh), video loop, huge bottle, oversized word */}
      <HeroUniverse
        activeUniverseIndex={activeUniverseIndex}
        onUniverseChange={setActiveUniverseIndex}
      />

      {/* 5. Curved SVG Ribbon Marquee: Sweeping arc with textPath on scroll */}
      <CurvedMarquee />

      {/* 6. Section 1 (Deep Green #07492A): Multi-layer differential parallax */}
      <div className="relative z-25 -mt-[12vh] scrub-stacked-section">
        <MultilayerParallax />
      </div>

      {/* 7. Section 2 (Off-white #FFF4F1): Horizontal Product Carousel with no borders */}
      <div className="relative z-30 -mt-[12vh] scrub-stacked-section clip-elliptical-bowl bg-[#FFF4F1] shadow-2xl">
        <ProductCatalog
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
          onSelectUniverse={handleSelectUniverse}
        />
      </div>

      {/* 8. Section 3 (Lime #D2E023): Label Formulation Transparency */}
      <div className="relative z-35 -mt-[12vh] scrub-stacked-section">
        <WhatsInsideSection />
      </div>

      {/* 9. Section 4 (Off-white #FFF4F1): FAQ Accordion with smooth grid & rotating '+' */}
      <div className="relative z-40 -mt-[12vh] scrub-stacked-section clip-elliptical-bowl bg-[#FFF4F1] shadow-2xl">
        <FaqSection />
      </div>

      {/* 10. Section 5 (Deep Green Transition): Pinned Full-Bleed Lifestyle Photo with Arc Mask */}
      <div className="relative z-45 -mt-[12vh] scrub-stacked-section">
        <LifestylePinnedSection />
      </div>

      {/* 11. Section 6 (Deep Green #07492A): Brand Footer Seamless with Lifestyle */}
      <div className="relative z-50 -mt-[12vh] scrub-stacked-section clip-elliptical-bowl shadow-2xl">
        <Footer />
      </div>

      {/* 12. Persistent Shopping Bag Drawer */}
      <CartDrawer />

      {/* 13. Complete Demo Checkout Simulation Modal */}
      <DemoCheckoutModal />
    </main>
  );
}
