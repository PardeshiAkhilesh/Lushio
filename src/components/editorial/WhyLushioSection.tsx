"use client";

import React from "react";
import { ShieldCheck, Droplets, Sparkles, SunMedium } from "lucide-react";
import { LimeUnderline, SquiggleAccent, RadiatingBurst } from "../motion/HandDrawnAccents";

export default function WhyLushioSection() {
  const pillars = [
    {
      icon: <Droplets className="w-6 h-6 text-[#D2E023]" />,
      number: "01",
      title: "Micro-Droplet Diffusion",
      description: "Our ergonomic trigger sprayer atomizes solutions into a fine fog, maximizing leaf surface contact without liquid dripping onto rugs or flooring.",
    },
    {
      icon: <SunMedium className="w-6 h-6 text-[#27B573]" />,
      number: "02",
      title: "Cold-Pressed Marine Kelp",
      description: "By skipping extreme heat industrial extraction, volatile phyto-compounds and trace minerals remain intact for direct foliar nourishment.",
    },
    {
      icon: <Sparkles className="w-6 h-6 text-[#D2E023]" />,
      number: "03",
      title: "Clean Ready-To-Use Ritual",
      description: "No sticky concentrates, syringe measuring, or chemical stink. Keep bottle on your living room shelf ready for effortless twice-weekly plant care.",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-[#27B573]" />,
      number: "04",
      title: "UV-Shielded Amber Glass",
      description: "Amber bottles block harmful UV frequencies from breaking down active botanical suspensions, ensuring consistent efficacy to the last mist.",
    },
  ];

  return (
    <section className="relative w-full py-24 sm:py-32 bg-[#0B4A3A] text-white clip-elliptical-bowl overflow-hidden shadow-2xl">
      {/* Background ambient accents */}
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#27B573]/20 blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#D2E023]/15 blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="flex items-center justify-center gap-2">
            <RadiatingBurst className="w-6 h-6 text-[#D2E023]" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#D2E023]">
              The Lushio Standard
            </span>
            <SquiggleAccent className="w-6 h-6 text-[#D2E023]" />
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            Why modern plant parents choose <LimeUnderline>Lushio</LimeUnderline>.
          </h2>
          <p className="text-white/70 text-sm sm:text-base leading-relaxed">
            Engineered around the rhythm of indoor living. Thoughtful design, laboratory cleanliness, and effortless application.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, i) => (
            <div
              key={i}
              className="bg-white/10 backdrop-blur-md p-6 rounded-24 border border-white/15 hover:bg-white/15 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {pillar.icon}
                  </div>
                  <span className="font-mono text-sm text-white/40 font-bold">
                    {pillar.number}
                  </span>
                </div>
                <h3 className="font-editorial text-xl font-bold text-white mb-2 leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/75 font-light leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
