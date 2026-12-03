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

            <div className="pt-2 text-xs text-white/75 space-y-2 max-w-sm">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#D2E023] flex-shrink-0 mt-0.5" />
                <span>HW7W+7JP, Lane Number 13, Tulaja Bhawani Nagar, Kharadi, Pune, Maharashtra 411014</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#D2E023] flex-shrink-0" />
                <a href="tel:+919607102752" className="hover:text-[#D2E023] transition-colors">
                  +91 9607102752
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#D2E023] flex-shrink-0" />
                <a href="mailto:supportlushio@gmail.com" className="hover:text-[#D2E023] transition-colors">
                  supportlushio@gmail.com
                </a>
              </div>
            </div>

            {/* Social Media Handles */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://www.facebook.com/share/1FL3LhtTwq/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Lushio on Facebook"
                className="w-10 h-10 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white hover:bg-[#D2E023] hover:text-[#07492A] transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/lushio18?fqnt=MWF5aW16MHBsNTR3aw%3D%3D&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Lushio on Instagram"
                className="w-10 h-10 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white hover:bg-[#D2E023] hover:text-[#07492A] transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5zm9.25 1.45a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4z" />
                </svg>
              </a>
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

          {/* Col 3: Our Story & Philosophy Pages */}
          <div className="col-span-2 sm:col-span-1 space-y-3">
            <h4 className="font-display text-xs font-bold uppercase tracking-widest text-[#D2E023]">
              Our Story
            </h4>
            <ul className="space-y-2 text-xs text-white/80 font-normal">
              <li>
                <Link href="/about" className="hover:text-[#D2E023] transition-colors py-0.5 inline-block">
                  About Lushio
                </Link>
              </li>
              <li>
                <Link href="/vision" className="hover:text-[#D2E023] transition-colors py-0.5 inline-block">
                  Our Vision &amp; Mission
                </Link>
              </li>
              <li>
                <Link href="/philosophy" className="hover:text-[#D2E023] transition-colors py-0.5 inline-block">
                  Our Philosophy
                </Link>
              </li>
            </ul>
            <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-[11px] text-white/60 space-y-0.5 mt-3">
              <p className="font-bold text-[#D2E023]">Concept Portfolio</p>
              <p>Demo prices only. No real transactions.</p>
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
