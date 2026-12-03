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

export default function AboutPage() {
  const environments = [
    {
      title: "Indoor Living Spaces",
      desc: "Helping indoor plants maintain their natural beauty, freshness and vitality while enhancing the atmosphere of your home.",
    },
    {
      title: "Balconies & Terraces",
      desc: "Supporting thriving balcony gardens and green corners, even in compact urban spaces.",
    },
    {
      title: "Home & Kitchen Gardens",
      desc: "Encouraging healthier plant growth and helping gardening enthusiasts cultivate flourishing green spaces.",
    },
    {
      title: "Outdoor Gardens",
      desc: "Supporting the long-term wellness of plants through thoughtful and consistent care.",
    },
    {
      title: "Everyday Plant Parenting",
      desc: "Making plant care simpler and more approachable for beginners and experienced gardeners alike.",
    },
  ];

  const commitments = [
    {
      title: "Purposeful Formulation",
      desc: "Developing solutions with specific plant-care needs in mind.",
    },
    {
      title: "Science-Driven Thinking",
      desc: "Bringing scientific understanding into everyday gardening practices.",
    },
    {
      title: "Practical Innovation",
      desc: "Making plant care easier, more convenient and accessible.",
    },
    {
      title: "Consistent Quality",
      desc: "Prioritising thoughtful product development and dependable experiences.",
    },
    {
      title: "Nature-Inspired Values",
      desc: "Keeping our connection with nature at the heart of what we create.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#FFF4F1] text-[#07492A] pt-20 sm:pt-28 md:pt-32 selection:bg-[#D2E023] selection:text-[#07492A]">
      <CustomCursor />
      <Header />

      {/* Hero Editorial Intro */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 pt-10 pb-20 sm:pb-28 space-y-8">
        <div className="flex items-center gap-2">
          <RadiatingBurst className="w-6 h-6 text-[#27B573]" />
          <span className="text-xs font-bold uppercase tracking-widest text-[#27B573]">
            About Lushio
          </span>
          <SquiggleAccent className="w-6 h-6 text-[#27B573]" />
        </div>

        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.06] text-[#07492A]">
          Where Botanical Science Meets the <LimeUnderline>Art of Living</LimeUnderline>.
        </h1>

        <div className="space-y-5 text-base sm:text-lg text-[#07492A]/85 leading-relaxed max-w-3xl">
          <p>
            At Lushio, we believe that plants are more than elements of décor — they are living expressions of nature, balance, growth and refined living. They bring freshness into our spaces, create a sense of calm in our everyday lives and remind us of our connection with the natural world. Every leaf, every new shoot and every blooming flower tells a story of life and possibilities.
          </p>
          <p className="font-semibold text-[#07492A]">
            Born from a deep passion for nature and a commitment to modern plant science, Lushio is a premium plant-care brand dedicated to transforming the way people understand, nurture and experience their green spaces.
          </p>
          <p>
            We believe that exceptional plant care should not be complicated. It should be thoughtful, effective, accessible and seamlessly integrated into modern lifestyles.
          </p>
          <p className="font-display text-xl sm:text-2xl font-extrabold text-[#07492A] pt-2">
            Our journey is driven by one simple belief: healthy plants create happier spaces.
          </p>
        </div>
      </section>

      {/* Deep Green Elliptical Section: Philosophy & Science */}
      <section className="bg-[#07492A] text-white clip-elliptical-bowl py-24 sm:py-32 px-5 sm:px-8 shadow-2xl">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-16">
          <div className="space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D2E023]">
              Our Philosophy
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold leading-tight">
              Beyond Ordinary Plant Care
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-white/85 leading-relaxed">
              <p>
                For us, plant care goes far beyond watering leaves or adding nutrients to the soil. It is about understanding what plants truly need to grow, flourish and maintain their natural vitality.
              </p>
              <p>
                Every plant has its own requirements, growth patterns and relationship with its environment. Understanding these needs is the foundation of our approach. We combine botanical knowledge, scientific understanding and nature-inspired innovation to develop solutions that support plants throughout their growth journey.
              </p>
              <p>
                From healthier roots and stronger stems to vibrant foliage and flourishing blooms, we believe that beautiful growth begins with the right care at every stage.
              </p>
              <p className="font-semibold text-[#D2E023]">
                At Lushio, we don&apos;t just focus on how plants look today; we focus on helping them thrive tomorrow.
              </p>
            </div>
          </div>

          <div className="space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D2E023]">
              Methodology
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold leading-tight">
              Science Meets Nature
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-white/85 leading-relaxed">
              <p>
                Nature has always been the greatest inspiration behind everything we do. But we also believe that modern plant care deserves a scientific approach.
              </p>
              <p>
                By bringing together plant science, carefully considered formulations and practical gardening knowledge, Lushio aims to make plant wellness more effective and reliable.
              </p>
              <p>
                Our focus is on developing thoughtful plant-care solutions that address everyday gardening challenges while supporting the natural growth processes of plants.
              </p>
              <p>
                Whether it is improving soil health, supporting root development, encouraging healthy foliage or maintaining overall plant vitality, every solution is designed with a clear purpose. We believe that the right combination of knowledge, innovation and consistency can make a meaningful difference in the way plants grow.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Off-white Section: Designed for Every Green Space */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 py-24 sm:py-28 space-y-10">
        <div className="space-y-3 max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#27B573]">
            Growing Environments
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#07492A]">
            Designed for Every Green Space
          </h2>
          <p className="text-sm sm:text-base text-[#07492A]/80 leading-relaxed">
            Every green space has a story, and every plant deserves the opportunity to flourish. Whether you are a first-time plant parent, a passionate gardening enthusiast or someone who finds peace in nurturing a beautiful garden, Lushio brings thoughtful plant-care solutions closer to you.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {environments.map((env, idx) => (
            <div
              key={idx}
              className="bg-white rounded-[24px] p-6 sm:p-7 shadow-sm border border-[#07492A]/8 space-y-2.5"
            >
              <span className="font-mono text-xs font-bold text-[#27B573]">0{idx + 1}</span>
              <h3 className="font-display text-xl font-extrabold text-[#07492A]">{env.title}</h3>
              <p className="text-xs sm:text-sm text-[#07492A]/75 leading-relaxed">{env.desc}</p>
            </div>
          ))}
        </div>

        <p className="font-display text-lg sm:text-xl font-bold text-[#07492A]">
          Wherever plants grow, our purpose remains the same — helping them grow beautifully.
        </p>
      </section>

      {/* Lime Section: Commitment to Quality & Innovation */}
      <section className="bg-[#D2E023] text-[#07492A] clip-elliptical-bowl py-24 sm:py-32 px-5 sm:px-8 shadow-2xl">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="max-w-3xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#07492A]/75">
              Our Standards
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
              Our Commitment to Quality & Innovation
            </h2>
            <p className="text-sm sm:text-base text-[#07492A]/85 leading-relaxed">
              We understand that plant care is a responsibility built on trust. When people choose a product for their plants, they expect more than just a solution; they expect something thoughtfully developed to support the health and growth of their green companions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {commitments.map((item, idx) => (
              <div key={idx} className="bg-[#FFF4F1] rounded-[24px] p-6 space-y-2 shadow-sm">
                <h3 className="font-display text-lg font-extrabold text-[#07492A]">{item.title}</h3>
                <p className="text-xs sm:text-sm text-[#07492A]/80 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <p className="text-sm sm:text-base font-semibold text-[#07492A]">
            We believe that innovation is meaningful only when it makes a positive difference to the everyday experience of caring for plants.
          </p>
        </div>
      </section>

      {/* Closing Section: Everyday Ritual, Vision & Welcome */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 py-24 sm:py-28 space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-14">
          <div className="space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#07492A]">
              Making Plant Care a Beautiful Everyday Ritual
            </h2>
            <p className="text-sm sm:text-base text-[#07492A]/80 leading-relaxed">
              In today&apos;s fast-moving world, reconnecting with nature has become more important than ever. A small indoor garden, a flourishing balcony or a few plants by the window can transform an ordinary space into something special.
            </p>
            <p className="text-sm sm:text-base text-[#07492A]/80 leading-relaxed">
              We want to make plant care an enjoyable part of everyday life — not another complicated responsibility. Lushio encourages people to slow down, observe nature, understand their plants and experience the satisfaction of nurturing something that grows.
            </p>
            <p className="text-sm sm:text-base text-[#07492A]/80 leading-relaxed">
              Because gardening is not just about the final result. It is about the little moments of growth, the joy of a new leaf, the excitement of a first bloom and the satisfaction of seeing your care turn into something beautiful.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#07492A]">
              Our Vision – A Greener Way of Living
            </h2>
            <p className="text-sm sm:text-base text-[#07492A]/80 leading-relaxed">
              We envision a future where plant care becomes an essential part of contemporary living, where every home has the opportunity to embrace greenery and every plant owner has access to thoughtful solutions that help their plants thrive.
            </p>
            <p className="text-sm sm:text-base text-[#07492A]/80 leading-relaxed">
              Our ambition is to build more than a plant-care brand. We aspire to create a community that appreciates nature, understands the importance of plant wellness and believes in making greener living a part of everyday life.
            </p>
            <p className="text-sm sm:text-base text-[#07492A]/80 leading-relaxed">
              Through continuous learning, innovation and a passion for botanical well-being, we aim to contribute to a world where people and plants grow together.
            </p>
          </div>
        </div>

        {/* Welcome Card */}
        <div className="bg-white rounded-[32px] p-8 sm:p-12 shadow-sm border border-[#07492A]/10 space-y-5">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#07492A]">
            Welcome to Lushio
          </h2>
          <p className="text-sm sm:text-base text-[#07492A]/80 leading-relaxed max-w-3xl">
            Lushio is where botanical well-being meets contemporary living. It is where science finds inspiration in nature, where thoughtful innovation meets everyday gardening, and where caring for plants becomes an experience worth celebrating. From the roots beneath the soil to the leaves reaching towards the light, every stage of growth deserves attention, understanding and care. We are here to make that journey simpler, more meaningful and more beautiful.
          </p>
          <div className="pt-2 space-y-1">
            <p className="font-display text-lg sm:text-xl font-extrabold text-[#07492A]">
              Because beautiful spaces deserve beautifully nurtured plants.
            </p>
            <p className="text-sm font-bold text-[#27B573] uppercase tracking-wider">
              Lushio – Grow Beautifully. Live Naturally.
            </p>
          </div>

          <div className="pt-4 flex flex-wrap gap-3">
            <Link
              href="/vision"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#07492A] text-white text-xs sm:text-sm font-bold uppercase tracking-wider hover:bg-[#0B4A3A] transition-colors"
            >
              <span>Our Vision & Mission</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/philosophy"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D2E023] text-[#07492A] text-xs sm:text-sm font-bold uppercase tracking-wider hover:bg-[#c5d320] transition-colors"
            >
              <span>Our Philosophy</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <CartDrawer />
      <DemoCheckoutModal />
    </main>
  );
}

