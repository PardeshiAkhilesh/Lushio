"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Sparkles, ArrowRight, Check, RefreshCw } from "lucide-react";
import { PRODUCT_UNIVERSES } from "@/config/products";
import { useCart } from "@/context/CartContext";
import { LimeUnderline, SquiggleAccent, RadiatingBurst } from "../motion/HandDrawnAccents";

interface PlantCareFinderProps {
  onSelectUniverse: (index: number) => void;
}

export default function PlantCareFinder({ onSelectUniverse }: PlantCareFinderProps) {
  const { addItem } = useCart();
  const [plantType, setPlantType] = useState<"foliage" | "flowering" | "soil">("foliage");
  const [careGoal, setCareGoal] = useState<"shine" | "root" | "pest" | "bloom">("shine");

  // Determine recommended product universe
  let recommendedIndex = 0; // NOVA
  if (plantType === "flowering" || careGoal === "bloom") {
    recommendedIndex = 5; // BLOOM
  } else if (careGoal === "pest") {
    recommendedIndex = 4; // GUARD
  } else if (plantType === "soil" || careGoal === "root") {
    recommendedIndex = 1; // TERRA
  } else if (careGoal === "shine") {
    recommendedIndex = 0; // NOVA
  }

  const recommendedProduct = PRODUCT_UNIVERSES[recommendedIndex];
  const defaultOption = recommendedProduct.options[0];

  const handleAddToCart = () => {
    addItem({
      id: `${recommendedProduct.slug}-${defaultOption.value}`,
      slug: recommendedProduct.slug,
      name: recommendedProduct.name,
      editorialTitle: recommendedProduct.editorialTitle,
      optionLabel: defaultOption.label,
      price: defaultOption.price,
      originalPrice: defaultOption.originalPrice,
      image: recommendedProduct.image,
      category: recommendedProduct.category,
      addOns: [],
    });
  };

  return (
    <section className="w-full py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="bg-[#FFF4F1] rounded-[36px] sm:rounded-[44px] p-6 sm:p-10 md:p-14 border border-[#07492A]/10 shadow-elevated relative overflow-hidden">
        {/* Decorative corner accent */}
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-[#D2E023]/20 blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Form: Find the Ideal Ritual */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <RadiatingBurst className="w-6 h-6 text-[#27B573]" />
                <span className="text-xs font-bold uppercase tracking-widest text-[#27B573]">
                  Interactive Botanical Diagnostic
                </span>
                <SquiggleAccent className="w-6 h-6 text-[#27B573]" />
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold tracking-tight text-[#07492A]">
                Find the ideal ritual for <LimeUnderline>your indoor plants</LimeUnderline>.
              </h2>
              <p className="text-[#07492A]/70 text-sm sm:text-base mt-2">
                Answer two quick questions to calculate the tailored formula for your indoor collection.
              </p>
            </div>

            {/* Question 1: Plant Type */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[#07492A]">
                1. What is your primary plant focus?
              </label>
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {[
                  { id: "foliage", label: "🌿 Foliage & Aroids" },
                  { id: "flowering", label: "🌸 Flowering & Orchids" },
                  { id: "soil", label: "🌱 Soil & Root Care" },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setPlantType(item.id as any)}
                    className={`p-3 rounded-20 text-xs font-bold transition-all text-center border ${
                      plantType === item.id
                        ? "bg-[#07492A] text-white border-[#07492A] shadow-md scale-102"
                        : "bg-white text-[#07492A]/75 border-[#07492A]/15 hover:border-[#07492A]/30"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Question 2: Care Goal */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[#07492A]">
                2. What does your plant need most right now?
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
                {[
                  { id: "shine", label: "Leaf Shine & Vitality" },
                  { id: "root", label: "Root Health & Soil" },
                  { id: "pest", label: "Gentle Leaf Shield" },
                  { id: "bloom", label: "Bud & Flower Boost" },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setCareGoal(item.id as any)}
                    className={`p-2.5 rounded-20 text-xs font-semibold transition-all text-center border ${
                      careGoal === item.id
                        ? "bg-[#D2E023] text-[#07492A] border-[#D2E023] shadow-sm font-bold scale-102"
                        : "bg-white text-[#07492A]/75 border-[#07492A]/15 hover:border-[#07492A]/30"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Recommendation Card */}
          <div className="lg:col-span-5 bg-white rounded-32 p-6 sm:p-8 border border-[#07492A]/10 shadow-xl flex flex-col justify-between space-y-6">
            <div className="flex items-center justify-between border-b border-[#07492A]/10 pb-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#27B573] bg-[#27B573]/10 px-2.5 py-1 rounded-full">
                  Recommended Match
                </span>
                <h3 className="font-editorial text-2xl font-bold text-[#07492A] mt-2">
                  {recommendedProduct.name}
                </h3>
                <div className="text-xs text-[#07492A]/60">
                  {recommendedProduct.editorialTitle}
                </div>
              </div>

              <div className="relative w-20 h-24 flex-shrink-0">
                <Image
                  src={recommendedProduct.image}
                  alt={recommendedProduct.name}
                  fill
                  className="object-contain"
                />
              </div>
            </div>

            <p className="text-xs text-[#07492A]/75 leading-relaxed">
              {recommendedProduct.shortDescription} Formulated with botanical precision and ready to use without measuring.
            </p>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-extrabold text-[#07492A]">
                  ₹{defaultOption.price}
                </span>
                <span className="text-xs text-[#07492A]/40 line-through">
                  ₹{defaultOption.originalPrice}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    onSelectUniverse(recommendedIndex);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-[#07492A] hover:bg-[#FFF4F1] border border-[#07492A]/15 transition-all"
                >
                  View Universe
                </button>
                <button
                  onClick={handleAddToCart}
                  className="px-5 py-2 rounded-full bg-[#0B4A3A] hover:bg-[#073A2E] text-white text-xs font-bold uppercase tracking-wider shadow-md transition-all active:scale-95 flex items-center gap-1.5"
                >
                  <span>Add to Bag</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
