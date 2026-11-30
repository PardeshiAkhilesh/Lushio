"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, Phone, MapPin, Check } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
  };

  return (
    <footer className="relative bg-[#07492A] text-white pt-24 pb-16 overflow-hidden select-none">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 z-10">
        {/* Newsletter & Brand Intro Banner */}
        <div className="bg-[#042B18] p-6 sm:p-12 rounded-[28px] sm:rounded-[32px] flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 shadow-xl">
          <div className="space-y-2 text-center lg:text-left max-w-xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D2E023]">
              The Lushio Dispatch
            </span>
            <h3 className="font-display text-xl sm:text-3xl font-extrabold tracking-tight [text-wrap:balance]">
              Indoor plant rituals delivered to your inbox.
            </h3>
            <p className="text-white/70 text-xs sm:text-sm font-normal">
              Practical seasonal care, light guides, and new botanical formula drops.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="w-full lg:w-auto flex-1 max-w-md">
            {subscribed ? (
              <div className="flex items-center gap-2 p-3 bg-[#27B573]/20 border border-[#27B573] rounded-full text-xs font-semibold text-[#D2E023]">
                <Check className="w-4 h-4 text-[#D2E023]" />
                <span>Demo subscription confirmed. Welcome to Lushio!</span>
              </div>
            ) : (
              <div className="relative flex items-center w-full">
                <input
                  type="email"
                  required
                  placeholder="Enter your email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full py-3.5 pl-4 sm:pl-5 pr-24 sm:pr-32 rounded-full bg-white/10 border border-white/15 text-white placeholder:text-white/40 text-base sm:text-sm outline-none focus:border-[#D2E023]"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 py-2.5 px-4 sm:px-5 rounded-full bg-[#D2E023] text-[#07492A] font-bold text-xs uppercase tracking-wider hover:bg-white transition-all flex items-center gap-1 shadow-md"
                >
                  <span>Join</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </form>
        </div>

        {/* Main Footer Links & Info: 2-col on mobile, 5-col on desktop */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10 pt-4">
          {/* Brand Col with Original Brand Logo (Spans full width on mobile) */}
          <div className="col-span-2 md:col-span-2 lg:col-span-2 space-y-5">
            <Link href="/" className="inline-block group" aria-label="Lushio Home">
              <Image
                src="/images/brand/lushio_logo_white.png"
                alt="Lushio — Elevated Plant Care"
                width={220}
                height={100}
                className="h-10 sm:h-14 w-auto object-contain transition-transform group-hover:scale-105"
              />
            </Link>

            <p className="text-xs sm:text-sm text-white/75 max-w-sm leading-relaxed font-normal">
              Elevated botanical nourishment designed for indoor living. Cold-pressed seaweed formulas and clean organic plant care.
            </p>

            <div className="pt-2 text-xs text-white/50 space-y-1.5">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#27B573] flex-shrink-0" />
                <span>Pune, Maharashtra, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#27B573] flex-shrink-0" />
                <span>hello@lushio.in (Concept Store)</span>
              </div>
            </div>
          </div>

          {/* Col 1: Universes */}
          <div className="space-y-3">
            <h4 className="font-display text-xs font-bold uppercase tracking-widest text-[#D2E023]">
              Universes
            </h4>
            <ul className="space-y-2 text-xs text-white/75 font-normal">
              <li className="py-0.5">01 NOVA — Seaweed</li>
              <li className="py-0.5">02 TERRA — Compost</li>
              <li className="py-0.5">03 STICKS — Spikes</li>
              <li className="py-0.5">04 MEADOW — Manure</li>
              <li className="py-0.5">05 GUARD — Pest Care</li>
              <li className="py-0.5">06 BLOOM — Flower</li>
            </ul>
          </div>

          {/* Col 2: Categories */}
          <div className="space-y-3">
            <h4 className="font-display text-xs font-bold uppercase tracking-widest text-[#D2E023]">
              Categories
            </h4>
            <ul className="space-y-2 text-xs text-white/75 font-normal">
              <li className="py-0.5">Sprays & Mists</li>
              <li className="py-0.5">Plant Food Sticks</li>
              <li className="py-0.5">Soil & Compost</li>
              <li className="py-0.5">Care Kits & Duos</li>
            </ul>
          </div>

          {/* Col 3: Legal & Demo Notice (Spans 2 cols on mobile) */}
          <div className="col-span-2 sm:col-span-1 space-y-3">
            <h4 className="font-display text-xs font-bold uppercase tracking-widest text-[#D2E023]">
              Transparency
            </h4>
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-[11px] text-white/60 space-y-1">
              <p className="font-bold text-[#D2E023]">Concept Portfolio</p>
              <p>Demo prices only. No financial transactions processed.</p>
              <p>Only verified label copy from NOVA 250ml.</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-white/50 gap-4">
          <p>© {new Date().getFullYear()} LUSHIO. Elevated Plant Care. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Next.js + GSAP + Lenis</span>
            <span>Concept Agency Design</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
