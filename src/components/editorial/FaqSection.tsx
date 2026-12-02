"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";
import { LimeUnderline, SquiggleAccent } from "../motion/HandDrawnAccents";
import FadeInRise from "../motion/FadeInRise";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "Is NOVA Seaweed Spray ready to use, or does it require dilution?",
      a: "NOVA is ready to use straight from the bottle. The trigger sprayer is calibrated to emit a fine mist. No measuring, water mixing, or dilution needed.",
    },
    {
      q: "How often should I mist my plants?",
      a: "For indoor foliage (Monsteras, Philodendrons, Pothos, Ficus), mist leaves once every 7 to 10 days during active growth, and every two weeks during winter.",
    },
    {
      q: "Can I use STICKS plant food alongside soil conditioners?",
      a: "Yes. Plant food sticks release steady nutrients directly at root level over 60 days, while soil conditioners maintain soil porosity and structure.",
    },
    {
      q: "Will NOVA leave marks or chalky residue on leaves?",
      a: "No. Because NOVA uses a botanical extract in an aqueous carrier with no synthetic silicones or dyes, the mist dries clean.",
    },
    {
      q: "How long does one 250ml spray bottle last?",
      a: "For an average indoor plant collection (6 to 10 pots), one 250ml amber bottle lasts approximately 45 to 60 days of regular use.",
    },
    {
      q: "Are these demo products and demo prices?",
      a: "Yes. All prices (e.g. ₹299 / ₹399) and checkout flows on this website are demo simulations built for interactive concept demonstration.",
    },
  ];

  const toggleFaq = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="w-full py-24 sm:py-32 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto select-none">
      <FadeInRise>
        <div className="text-center mb-16 space-y-3">
          <div className="flex items-center justify-center gap-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#27B573]">
              Clear Answers
            </span>
            <SquiggleAccent className="w-6 h-6 text-[#27B573]" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#07492A]">
            Frequently Asked <LimeUnderline>Questions</LimeUnderline>.
          </h2>
          <p className="text-[#07492A]/70 text-sm sm:text-base font-normal">
            Practical answers for everyday indoor plant care.
          </p>
        </div>
      </FadeInRise>

      <div className="space-y-4">
        {faqs.map((faq, i) => {
          const isOpen = openIndex === i;
          return (
            <FadeInRise key={i} delay={i * 0.06}>
              <div className="bg-white rounded-[24px] overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border-0">
                <button
                  onClick={() => toggleFaq(i)}
                  className="w-full p-4.5 sm:p-6 min-h-[52px] text-left flex items-center justify-between gap-3 sm:gap-4 font-display font-bold text-sm sm:text-lg text-[#07492A] hover:text-[#27B573] transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="[text-wrap:balance]">{faq.q}</span>
                  <span
                    className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#FFF4F1] flex items-center justify-center text-[#07492A] flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-45 bg-[#D2E023]" : ""
                    }`}
                  >
                    <Plus className="w-4 h-4" />
                  </span>
                </button>

                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-4.5 sm:px-6 pb-5 sm:pb-6 pt-1 text-xs sm:text-sm text-[#07492A]/75 font-normal leading-relaxed border-t border-[#07492A]/6">
                      {faq.a}
                    </div>
                  </div>
                </div>
              </div>
            </FadeInRise>
          );
        })}
      </div>
    </section>
  );
}
