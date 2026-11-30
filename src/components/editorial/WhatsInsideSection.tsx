"use client";

import React from "react";
import Image from "next/image";
import { LimeUnderline, SquiggleAccent, RadiatingBurst } from "../motion/HandDrawnAccents";
import SplitHeading from "../motion/SplitHeading";
import FadeInRise from "../motion/FadeInRise";

export default function WhatsInsideSection() {
  const ingredients = [
    {
      number: "01",
      title: "Cold-Pressed Seaweed Extract",
      source: "Ascophyllum nodosum marine algae",
      description: "Extracted without excessive heat to protect natural botanical compounds for direct foliar nourishment.",
      image: "/images/ingredients/nova_seaweed.png",
      tag: "Botanical Active",
    },
    {
      number: "02",
      title: "Purified Aqueous Base",
      source: "Sterile aqueous carrier",
      description: "Allows uniform micro-droplet diffusion across leaf surfaces with zero sticky build-up or chemical odor.",
      image: "/images/ingredients/droplet.png",
      tag: "Carrier",
    },
    {
      number: "03",
      title: "UV-Shielded Amber Glass",
      source: "250 ml calibrated trigger bottle",
      description: "Protects sensitive botanical actives from ambient light degradation from first mist to last.",
      image: "/images/products/nova.png",
      tag: "Packaging",
    },
  ];

  return (
    <section className="w-full py-28 sm:py-36 px-4 sm:px-6 lg:px-8 bg-[#D2E023] text-[#07492A] clip-elliptical-bowl shadow-2xl select-none">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-start">
        {/* Left Column: Bold Editorial & Generous Whitespace (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="flex items-center gap-2">
            <RadiatingBurst className="w-6 h-6 text-[#07492A]" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#07492A]/80">
              Label Transparency
            </span>
            <SquiggleAccent className="w-6 h-6 text-[#07492A]" />
          </div>

          <SplitHeading
            lines={["What goes", "into the bottle."]}
            className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#07492A] leading-[1.05]"
          />

          <p className="text-[#07492A]/85 text-base sm:text-lg leading-relaxed max-w-md font-normal">
            Grounding every formulation in the exact botanical compounds printed on the NOVA label. No synthetic dyes, no chemical perfumes, zero exaggerated claims.
          </p>

          <div className="pt-6 border-t border-[#07492A]/20">
            <span className="text-xs font-mono uppercase tracking-wider text-[#07492A]/70 font-semibold block mb-1">
              Standard Formulation
            </span>
            <span className="font-display text-2xl font-extrabold text-[#07492A]">
              NOVA 250 ML
            </span>
          </div>
        </div>

        {/* Right Column: 1-col on phones, 2-col on tablets, stacked rows on desktop (7 cols) */}
        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4 sm:gap-6">
          {ingredients.map((item, idx) => (
            <FadeInRise key={idx} delay={idx * 0.1}>
              <div className="bg-[#FFF4F1] rounded-[28px] sm:rounded-[32px] p-5 sm:p-7 md:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-5 sm:gap-6 shadow-sm hover:shadow-md transition-shadow duration-300 h-full">
                {/* Visual Thumbnail */}
                <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-2xl bg-white flex items-center justify-center flex-shrink-0 p-2.5 sm:p-3 shadow-inner">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={80}
                    height={80}
                    className="max-h-16 max-w-16 sm:max-h-20 sm:max-w-20 object-contain filter drop-shadow-sm"
                  />
                </div>

                {/* Content */}
                <div className="flex-1 space-y-1.5 sm:space-y-2 text-center sm:text-left">
                  <div className="flex items-center justify-center sm:justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-[#07492A] text-white">
                      {item.tag}
                    </span>
                    <span className="hidden sm:inline font-mono text-xs font-bold text-[#07492A]/40">
                      {item.number} / 03
                    </span>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl md:text-2xl font-extrabold text-[#07492A] leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-[11px] sm:text-xs text-[#07492A]/60 font-semibold uppercase tracking-wider">
                    {item.source}
                  </p>

                  <p className="text-xs sm:text-sm text-[#07492A]/80 font-normal leading-relaxed pt-0.5 sm:pt-1">
                    {item.description}
                  </p>
                </div>
              </div>
            </FadeInRise>
          ))}
        </div>
      </div>
    </section>
  );
}
