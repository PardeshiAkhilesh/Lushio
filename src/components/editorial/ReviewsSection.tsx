"use client";

import React, { useRef } from "react";
import { Star, ChevronLeft, ChevronRight, Quote, Heart } from "lucide-react";
import { LimeUnderline, SquiggleAccent } from "../motion/HandDrawnAccents";

export default function ReviewsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const reviews = [
    {
      id: 1,
      author: "Priya V.",
      location: "Bangalore",
      plant: "Monstera Deliciosa & Ficus Lyrata",
      rating: 5,
      date: "Verified Parent",
      title: "Finally, a spray bottle that doesn't leak or smell like a chemistry lab.",
      review: "The NOVA mist is so fine that my large Monstera leaves absorb it completely without dripping down onto my wooden floorboards. The amber bottle looks so beautiful sitting on my living room bookshelf.",
      productUsed: "NOVA Seaweed Spray",
    },
    {
      id: 2,
      author: "Rohan Deshmukh",
      location: "Pune",
      plant: "Anthurium & Philodendron Birkin",
      rating: 5,
      date: "Verified Parent",
      title: "STICKS plant food saved my container plants during my 3-week travel.",
      review: "Pushed two sticks into each pot before my trip. Returned home to vibrant emerald new growth and healthy aerial roots. No measuring, zero mess.",
      productUsed: "STICKS 30-Pack",
    },
    {
      id: 3,
      author: "Sneha Nair",
      location: "Mumbai",
      plant: "Calathea Orbifolia & Peace Lily",
      rating: 5,
      date: "Verified Parent",
      title: "Gentle on sensitive foliage with zero leaf burn.",
      review: "Calatheas are notoriously finicky with tap water and harsh chemicals. Lushio's botanical base caused zero brown edging, keeping leaf patterns crisp and lush.",
      productUsed: "NOVA & BLOOM Duo",
    },
    {
      id: 4,
      author: "Karan Mehta",
      location: "Delhi",
      plant: "Syngonium & Epipremnum Aureum",
      rating: 5,
      date: "Verified Parent",
      title: "The vermicompost texture is silky and genuinely odorless.",
      review: "TERRA crumbs blend into my indoor potting mixes seamlessly. You can tell it is cleanly screened with none of the usual debris or damp smell.",
      productUsed: "TERRA 1kg Pouch",
    },
  ];

  const scroll = (dir: "left" | "right") => {
    if (scrollRef.current) {
      const offset = dir === "left" ? -360 : 360;
      scrollRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  return (
    <section className="w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#27B573]">
              Community Voices
            </span>
            <SquiggleAccent className="w-6 h-6 text-[#27B573]" />
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#07492A]">
            Adored by <LimeUnderline>indoor botanists</LimeUnderline>.
          </h2>
          <p className="text-[#07492A]/70 text-sm sm:text-base max-w-xl mt-2">
            Read authentic experiences from plant collectors cultivating thriving indoor jungles across India.
          </p>
        </div>

        <div className="flex items-center gap-2 self-end">
          <button
            onClick={() => scroll("left")}
            aria-label="Scroll reviews left"
            className="w-10 h-10 rounded-full border border-[#07492A]/20 flex items-center justify-center text-[#07492A] hover:bg-[#07492A] hover:text-white transition-all shadow-sm"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => scroll("right")}
            aria-label="Scroll reviews right"
            className="w-10 h-10 rounded-full border border-[#07492A]/20 flex items-center justify-center text-[#07492A] hover:bg-[#07492A] hover:text-white transition-all shadow-sm"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Reviews Carousel */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto pb-4 no-scrollbar snap-x snap-mandatory"
        style={{ scrollbarWidth: "none" }}
      >
        {reviews.map((rev) => (
          <div
            key={rev.id}
            className="flex-shrink-0 w-[300px] sm:w-[380px] bg-white rounded-24 p-6 sm:p-8 shadow-sm hover:shadow-lg transition-all border border-[#07492A]/8 flex flex-col justify-between snap-start"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-1 text-[#FFB800]">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-[11px] font-semibold text-[#27B573] bg-[#27B573]/10 px-2.5 py-0.5 rounded-full">
                  {rev.date}
                </span>
              </div>

              <h4 className="font-editorial text-base sm:text-lg font-bold text-[#07492A] mb-2 leading-snug">
                "{rev.title}"
              </h4>

              <p className="text-xs sm:text-sm text-[#07492A]/70 leading-relaxed italic mb-6">
                "{rev.review}"
              </p>
            </div>

            <div className="pt-4 border-t border-[#07492A]/8 flex items-center justify-between text-xs">
              <div>
                <div className="font-bold text-[#07492A]">{rev.author}</div>
                <div className="text-[11px] text-[#07492A]/50">{rev.location} • {rev.plant}</div>
              </div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#07492A]/60 bg-[#FFF4F1] px-2 py-1 rounded">
                {rev.productUsed}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
