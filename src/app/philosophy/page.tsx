"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/shop/CartDrawer";
import DemoCheckoutModal from "@/components/shop/DemoCheckoutModal";
import CustomCursor from "@/components/ui/CustomCursor";
import { LimeUnderline, SquiggleAccent, RadiatingBurst } from "@/components/motion/HandDrawnAccents";

export default function PhilosophyPage() {
  const pillars = [
    {
      num: "01",
      label: "SCIENCE",
      subtitle: "Understanding Growth. Inspiring Better Care.",
      paragraphs: [
        "We believe that better plant care begins with better understanding. From root development and nutrient absorption to healthy foliage and natural plant protection, every aspect of plant growth deserves thoughtful attention.",
        "Our approach is driven by scientific knowledge, continuous learning and an understanding of the diverse needs of plants. We aim to translate plant science into practical, effective solutions that help people make more informed decisions about everyday gardening.",
        "For us, science is not simply a part of product development; it is the foundation of creating purposeful plant-care experiences.",
      ],
    },
    {
      num: "02",
      label: "NATURE",
      subtitle: "Inspired by Nature. Guided by Its Wisdom.",
      paragraphs: [
        "Nature is our greatest inspiration and the foundation of our philosophy. We believe that plants thrive when their natural growing processes are understood, respected and supported.",
        "Our approach embraces botanical inspiration, responsible plant care and a deeper appreciation for the relationship between plants and their surroundings.",
        "We aim to develop thoughtful solutions that work in harmony with the needs of plants while encouraging more conscious and responsible gardening practices.",
        "Because caring for nature begins with understanding it.",
      ],
    },
    {
      num: "03",
      label: "ELEVATION",
      subtitle: "Transforming Everyday Care into Something Exceptional.",
      paragraphs: [
        "We believe plant care deserves to be more than an ordinary routine. It should be an experience that brings satisfaction, confidence and a deeper connection with the green spaces around us.",
        "Through thoughtful product development, convenient solutions and a focus on quality, we aim to elevate the way people nurture their plants.",
        "Whether someone is caring for a single indoor plant or maintaining a flourishing garden, we want to make exceptional plant care feel simple, accessible and rewarding.",
        "For us, elevation means bringing together effectiveness, convenience and refined living in every aspect of the plant-care journey.",
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-[#FFF4F1] text-[#07492A] pt-20 sm:pt-28 md:pt-32 selection:bg-[#D2E023] selection:text-[#07492A]">
      <CustomCursor />
      <Header />

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 pt-10 pb-20 sm:pb-28 space-y-8">
        <div className="flex items-center gap-2">
          <RadiatingBurst className="w-6 h-6 text-[#27B573]" />
          <span className="text-xs font-bold uppercase tracking-widest text-[#27B573]">
            Our Philosophy
          </span>
          <SquiggleAccent className="w-6 h-6 text-[#27B573]" />
        </div>

        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.06] text-[#07492A]">
          Nature, <LimeUnderline>Refined by Science</LimeUnderline>.
        </h1>

        <div className="space-y-5 text-base sm:text-lg text-[#07492A]/85 leading-relaxed max-w-3xl">
          <p>
            At Lushio, we believe exceptional plant care begins with understanding what plants truly need. Every plant has its own way of growing, adapting and responding to its environment. Nurturing that growth requires more than routine care — it requires knowledge, thoughtful innovation and a genuine respect for nature.
          </p>
          <p>
            Our philosophy is rooted in the belief that the best plant-care experiences emerge when scientific understanding and nature work together. We bring together botanical knowledge, modern plant science and carefully considered innovation to create a more meaningful approach to plant wellness.
          </p>
          <p>
            We believe plant care should not only support healthier growth but also make the experience of nurturing greenery more effortless, rewarding and accessible.
          </p>
          <p className="font-display text-xl sm:text-2xl font-extrabold text-[#07492A] pt-2">
            Everything we do is guided by three essential principles.
          </p>
        </div>
      </section>

      {/* Three Pillars (Deep Green Elliptical Section) */}
      <section className="bg-[#07492A] text-white clip-elliptical-bowl py-24 sm:py-32 px-5 sm:px-8 shadow-2xl">
        <div className="max-w-5xl mx-auto space-y-10">
          {pillars.map((p) => (
            <div
              key={p.num}
              className="bg-white/10 backdrop-blur-md rounded-[32px] p-7 sm:p-10 border border-white/15 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
            >
              <div className="lg:col-span-4 space-y-2">
                <span className="font-mono text-sm font-bold text-[#D2E023]">
                  {p.num}. {p.label}
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-snug">
                  {p.subtitle}
                </h2>
              </div>
              <div className="lg:col-span-8 space-y-4 text-sm sm:text-base text-white/85 leading-relaxed">
                {p.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Closing Section */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 py-24 space-y-6">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#07492A]">
          A Philosophy That Grows with Nature
        </h2>
        <div className="space-y-4 text-sm sm:text-base text-[#07492A]/85 leading-relaxed max-w-3xl">
          <p className="font-semibold text-[#07492A]">
            Science gives us understanding. Nature gives us inspiration. Elevation gives us purpose.
          </p>
          <p>
            Together, these principles shape everything we stand for at Lushio — from the way we approach innovation to the experiences we aspire to create.
          </p>
          <p>
            We don&apos;t simply create plant-care products. We create a better way to understand, nurture and care for the green life around us.
          </p>
        </div>

        <p className="text-sm font-bold text-[#27B573] uppercase tracking-wider pt-2">
          Lushio — Where Nature Meets Knowledge, and Care Becomes an Art.
        </p>

        <div className="pt-4 flex flex-wrap gap-3">
          <Link
            href="/about"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#07492A] text-white text-xs sm:text-sm font-bold uppercase tracking-wider hover:bg-[#0B4A3A] transition-colors"
          >
            <span>About Lushio</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/vision"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D2E023] text-[#07492A] text-xs sm:text-sm font-bold uppercase tracking-wider hover:bg-[#c5d320] transition-colors"
          >
            <span>Our Vision & Mission</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <Footer />
      <CartDrawer />
      <DemoCheckoutModal />
    </main>
  );
}

