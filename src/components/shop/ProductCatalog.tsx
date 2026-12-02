"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { CATALOG_PRODUCTS } from "@/config/catalogProducts";
import { ProductCategory } from "@/types/product";
import { LimeUnderline, SquiggleAccent, DirectionalSwoopArrow, RadiatingBurst } from "../motion/HandDrawnAccents";

interface ProductCatalogProps {
  activeCategory: ProductCategory | "All";
  onSelectCategory: (category: ProductCategory | "All") => void;
  onSelectUniverse: (index: number) => void;
}

export default function ProductCatalog({
  activeCategory,
  onSelectCategory,
  onSelectUniverse,
}: ProductCatalogProps) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const categories: (ProductCategory | "All")[] = [
    "All",
    "Soil",
    "Pesticide",
    "Fertilizer",
    "Gardening Decor",
    "Sprays",
    "Fertilisers",
    "Soil and Compost",
    "Care Kits",
  ];

  const filteredProducts =
    activeCategory === "All"
      ? CATALOG_PRODUCTS
      : CATALOG_PRODUCTS.filter((p) => p.category === activeCategory);

  const scrollCarousel = (direction: "left" | "right") => {
    if (carouselRef.current) {
      const cardWidth = window.innerWidth < 640 ? window.innerWidth * 0.85 : 392;
      const offset = direction === "left" ? -cardWidth : cardWidth;
      carouselRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  const handleSelectTab = (cat: ProductCategory | "All", e: React.MouseEvent<HTMLButtonElement>) => {
    onSelectCategory(cat);
    if (e.currentTarget) {
      e.currentTarget.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  };

  return (
    <section id="shop-catalog" className="w-full py-16 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative select-none">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-12 relative">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <RadiatingBurst className="w-6 h-6 text-[#27B573]" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#27B573]">
              The Lineup
            </span>
            <SquiggleAccent className="w-6 h-6 text-[#27B573]" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#07492A]">
            Elevated formulas for <LimeUnderline>indoor care</LimeUnderline>.
          </h2>
          <p className="text-[#07492A]/70 text-xs sm:text-base max-w-xl mt-2 font-normal">
            Tap or click any formula to launch its full-viewport universe with active 3D ingredients and spatial ambient color.
          </p>
        </div>

        {/* Directional swoop arrow & Controls placed close to the cards */}
        <div className="flex items-center justify-between sm:justify-end gap-4 w-full md:w-auto">
          <div className="hidden lg:block relative -bottom-2 -left-4">
            <DirectionalSwoopArrow className="w-16 h-16 text-[#D2E023]" />
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <button
              onClick={() => scrollCarousel("left")}
              aria-label="Scroll left"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border border-[#07492A]/10 flex items-center justify-center text-[#07492A] hover:bg-[#07492A] hover:text-white transition-all shadow-sm active:scale-95"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scrollCarousel("right")}
              aria-label="Scroll right"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border border-[#07492A]/10 flex items-center justify-center text-[#07492A] hover:bg-[#07492A] hover:text-white transition-all shadow-sm active:scale-95"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Category Pills: Horizontal swipeable with snap & active tab centered */}
      <div
        ref={tabsRef}
        data-lenis-prevent
        className="mb-10 sm:mb-14 flex items-center p-1.5 rounded-full bg-white border border-[#07492A]/10 shadow-sm max-w-full overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-smooth touch-pan-x"
        style={{ scrollbarWidth: "none" }}
      >
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={(e) => handleSelectTab(cat, e)}
              className={`relative px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 whitespace-nowrap select-none snap-center flex-shrink-0 ${
                isActive
                  ? "bg-[#D2E023] text-[#07492A] shadow-md font-bold"
                  : "text-[#07492A]/70 hover:text-[#07492A] hover:bg-[#FFF4F1]/60"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Large Cards with NO borders, 82-85% phone width for natural edge peek */}
      <div
        ref={carouselRef}
        data-lenis-prevent
        className="flex gap-5 sm:gap-8 overflow-x-auto pt-14 sm:pt-16 pb-8 snap-x snap-mandatory no-scrollbar cursor-grab active:cursor-grabbing touch-pan-x"
        style={{ scrollbarWidth: "none" }}
      >
        {filteredProducts.map((product) => {
          return (
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              className="flex-shrink-0 w-[82vw] max-w-[340px] sm:w-[360px] bg-white rounded-[32px] p-6 sm:p-7 shadow-elevated hover:shadow-floating transition-all duration-500 flex flex-col justify-between group cursor-pointer snap-start relative border-0"
            >
              {/* Product visual overlapping top edge */}
              <div className="relative w-full h-64 -mt-20 flex items-center justify-center pointer-events-none">
                <div className="absolute w-48 h-48 rounded-full opacity-40 group-hover:scale-110 transition-transform duration-700 blur-sm bg-[#D2E023]/30" />
                {product.universeIndex !== undefined ? (
                  <div className="relative w-44 h-60 group-hover:-translate-y-3 transition-transform duration-500 filter drop-shadow-[0_20px_25px_rgba(0,0,0,0.18)]">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-contain"
                    />
                  </div>
                ) : (
                  <div className="relative w-56 h-56 rounded-[24px] overflow-hidden shadow-lg group-hover:-translate-y-2 transition-transform duration-500 bg-white border border-[#07492A]/5">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
              </div>

              {/* Card Meta & Details */}
              <div className="space-y-3 mt-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#07492A]/60">
                    {product.category}
                  </span>
                  <span className="text-[10px] font-mono text-[#07492A]/60 font-bold">
                    ★ {product.rating.toFixed(1)}
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#07492A] group-hover:text-[#27B573] transition-colors leading-tight line-clamp-2">
                  {product.name}
                </h3>

                <p className="text-xs sm:text-sm text-[#07492A]/75 font-normal line-clamp-2 leading-relaxed">
                  {product.shortDescription}
                </p>

                {/* Price and CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-[#07492A]/8">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#07492A]/50 block">
                      Price
                    </span>
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-xl font-extrabold text-[#07492A]">
                        ₹{product.price}
                      </span>
                      <span className="text-xs text-[#07492A]/40 line-through">
                        ₹{product.originalPrice}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#07492A] text-white text-xs font-semibold group-hover:bg-[#D2E023] group-hover:text-[#07492A] transition-colors">
                    <span>View Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
