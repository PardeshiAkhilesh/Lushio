"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Search, User, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { ProductCategory } from "@/types/product";

interface HeaderProps {
  onSelectCategory?: (category: ProductCategory) => void;
  onSelectUniverse?: (index: number) => void;
}

export default function Header({ onSelectCategory, onSelectUniverse }: HeaderProps) {
  const { totalItemsCount, toggleCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const categories: ProductCategory[] = ["Sprays", "Fertilisers", "Soil and Compost", "Care Kits"];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] w-full transition-all duration-300 animate-in fade-in duration-500 ${
        scrolled
          ? "bg-white/25 backdrop-blur-md border-b border-[#07492A]/10 py-3.5 sm:py-4 shadow-sm"
          : "bg-[#FFF4F1] border-b border-[#07492A]/8 py-5 sm:py-6 md:py-7"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between relative">
        {/* Left: Mobile Menu Trigger & Desktop Category Links */}
        <div className="flex items-center gap-5 sm:gap-6 z-10">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 -ml-2 rounded-full text-[#07492A] hover:bg-[#07492A]/5 md:hidden transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>

          {/* Desktop Categories — Enlarged, bold, and high-presence typography */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-8 xl:gap-9 text-sm lg:text-[16px] font-bold tracking-wider uppercase">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  if (onSelectCategory) onSelectCategory(cat);
                  const el = document.getElementById("shop-catalog");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-[#07492A]/85 hover:text-[#07492A] transition-colors relative py-1.5 after:absolute after:bottom-0 after:left-0 after:w-0 hover:after:w-full after:h-[2.5px] after:bg-[#D2E023] after:transition-all whitespace-nowrap"
              >
                {cat}
              </button>
            ))}
          </nav>
        </div>

        {/* Center: EXACT MATHEMATICAL MIDDLE LOGO — Prominent, large original brand mark */}
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center pointer-events-auto z-20">
          <Link
            href="/"
            className="flex items-center justify-center group transition-transform hover:scale-[1.03]"
            aria-label="Lushio — Elevated Plant Care Home"
          >
            <Image
              src="/images/brand/lushio_logo_dark.png"
              alt="Lushio — Elevated Plant Care"
              width={260}
              height={118}
              priority
              className={`w-auto object-contain transition-all duration-300 group-hover:opacity-90 ${
                scrolled
                  ? "h-11 sm:h-12 md:h-13"
                  : "h-13 sm:h-16 md:h-18 lg:h-20"
              }`}
            />
          </Link>
        </div>

        {/* Right: Search, Account & Shopping Bag with larger icons and controls */}
        <div className="flex items-center justify-end gap-3 sm:gap-5 z-10">
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="p-2.5 sm:p-3 rounded-full text-[#07492A] hover:bg-[#07492A]/8 transition-colors"
            aria-label="Search products"
          >
            <Search className="w-5.5 h-5.5 sm:w-6 sm:h-6" />
          </button>

          <button
            onClick={() => {
              alert("Account portal: Guest Demo Profile active. All features unlocked for demonstration.");
            }}
            className="hidden sm:flex p-2.5 sm:p-3 rounded-full text-[#07492A] hover:bg-[#07492A]/8 transition-colors"
            aria-label="User Account"
          >
            <User className="w-5.5 h-5.5 sm:w-6 sm:h-6" />
          </button>

          {/* Bag button with live item counter */}
          <button
            onClick={toggleCart}
            className="relative flex items-center justify-center p-3 sm:p-3.5 rounded-full bg-[#07492A] text-white hover:bg-[#042B18] transition-all shadow-md active:scale-95"
            aria-label={`Shopping Bag (${totalItemsCount} items)`}
          >
            <ShoppingBag className="w-5.5 h-5.5 sm:w-6 sm:h-6 text-white" />
            {totalItemsCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex items-center justify-center min-w-5.5 h-5.5 px-1.5 rounded-full bg-[#D2E023] text-[#07492A] text-xs font-black shadow-md animate-pulse-subtle">
                {totalItemsCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Expandable Search Input Bar */}
      {searchOpen && (
        <div className="max-w-xl mx-auto px-4 mt-3">
          <div className="relative flex items-center">
            <Search className="absolute left-4 w-4 h-4 text-[#07492A]/50" />
            <input
              type="text"
              autoFocus
              placeholder="Search botanical sprays, vermicompost, food sticks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-10 py-2.5 rounded-full bg-white border border-[#07492A]/20 text-xs sm:text-sm text-[#07492A] outline-none focus:border-[#27B573] shadow-sm"
            />
            <button
              onClick={() => setSearchOpen(false)}
              className="absolute right-3 p-1 rounded-full text-[#07492A]/50 hover:text-[#07492A]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#07492A]/10 mt-3 px-6 py-5 bg-[#FFF4F1] space-y-4 shadow-lg">
          <div className="pb-3 border-b border-[#07492A]/10 flex items-center justify-between">
            <Image
              src="/images/brand/lushio_logo_dark.png"
              alt="Lushio Logo"
              width={120}
              height={54}
              className="h-8 w-auto object-contain"
            />
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#07492A]/60">
              Navigation
            </span>
          </div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#07492A]/50">
            Categories
          </p>
          <div className="flex flex-col space-y-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  if (onSelectCategory) onSelectCategory(cat);
                  setMobileMenuOpen(false);
                  const el = document.getElementById("shop-catalog");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="text-left font-display text-lg font-bold text-[#07492A] hover:text-[#27B573] py-1"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
