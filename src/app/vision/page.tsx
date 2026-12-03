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

export default function VisionMissionPage() {
  const missionCommitments = [
    {
      num: "01",
      title: "Advanced Plant Wellness",
      body: "We are dedicated to developing innovative plant-care solutions that support essential aspects of plant health, including nutrition, protection, root development, healthy growth and overall vitality. By combining scientific understanding with nature-inspired thinking, we aim to address the diverse needs of plants at every stage of their growth journey.",
    },
    {
      num: "02",
      title: "Simplified Plant Care",
      body: "We believe that caring for plants should be an enjoyable experience, not a complicated task. Our goal is to make professional-inspired plant care more convenient, approachable and accessible for modern households, gardening enthusiasts and first-time plant owners alike. We aim to simplify everyday gardening through thoughtfully designed solutions that fit naturally into people's lifestyles.",
    },
    {
      num: "03",
      title: "Quality Without Compromise",
      body: "Quality is at the heart of everything we create. We are committed to thoughtful product development, carefully considered formulations and consistent quality standards. From the selection of ingredients to the overall product experience, we strive to ensure that every Lushio solution reflects our dedication to reliability, performance and customer trust.",
    },
    {
      num: "04",
      title: "Nature-Led Innovation",
      body: "We believe meaningful innovation begins with understanding nature. Our approach focuses on combining modern plant science, continuous learning and responsible innovation to develop solutions that respect the natural processes of plant growth. We aspire to encourage more conscious gardening practices and contribute towards a healthier relationship between people and the environment.",
    },
    {
      num: "05",
      title: "Elevated Living",
      body: "We want to make greenery an essential part of contemporary living. Whether it is a small indoor corner, a flourishing balcony, a home garden or a vibrant outdoor space, our mission is to help people transform ordinary surroundings into refreshing environments filled with natural beauty. We believe that healthier plants can inspire more beautiful spaces and a more fulfilling everyday experience.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#FFF4F1] text-[#07492A] pt-20 sm:pt-28 md:pt-32 selection:bg-[#D2E023] selection:text-[#07492A]">
      <CustomCursor />
      <Header />

      {/* OUR VISION */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 pt-10 pb-20 sm:pb-28 space-y-8">
        <div className="flex items-center gap-2">
          <RadiatingBurst className="w-6 h-6 text-[#27B573]" />
          <span className="text-xs font-bold uppercase tracking-widest text-[#27B573]">
            Our Vision
          </span>
          <SquiggleAccent className="w-6 h-6 text-[#27B573]" />
        </div>

        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.06] text-[#07492A]">
          Inspiring a Greener Tomorrow, <LimeUnderline>One Plant at a Time</LimeUnderline>.
        </h1>

        <div className="space-y-5 text-base sm:text-lg text-[#07492A]/85 leading-relaxed max-w-3xl">
          <p>
            At Lushio, our vision is to become a globally recognised name in elevated plant care, inspiring a new generation of plant lovers to embrace greener, healthier and more beautiful ways of living.
          </p>
          <p>
            We envision a world where plant wellness becomes an integral part of modern lifestyles — where greenery is not limited to gardens, but becomes a natural part of every home, balcony, workspace and urban environment. We aspire to make it easier for people everywhere to create flourishing green spaces through innovation, scientific understanding and a deeper connection with nature.
          </p>
          <p>
            We believe the future of plant care lies in bringing together nature and modern science. By continuously exploring better solutions, advancing our understanding of plant wellness and developing thoughtful care experiences, we aim to redefine how people nurture their plants.
          </p>
          <p>
            Our ambition extends beyond creating plant-care products. We want to build a movement that encourages people to appreciate the value of greenery, discover the joy of gardening and make plant wellness a meaningful part of their everyday lives.
          </p>
          <p>
            We see a future where every individual, regardless of their gardening experience or available space, can confidently nurture plants and experience the satisfaction of watching them flourish.
          </p>
          <p>
            We aspire to elevate plant care from an everyday responsibility into a rewarding lifestyle experience — one that promotes healthier plants, more vibrant spaces and a stronger connection between people and nature.
          </p>
          <p>
            Through purposeful innovation, quality-driven solutions and a passion for botanical well-being, Lushio aims to contribute to a greener world where growth, beauty and sustainability go hand in hand.
          </p>
        </div>

        <div className="bg-white rounded-[28px] p-6 sm:p-8 border border-[#07492A]/10 shadow-sm max-w-3xl space-y-2">
          <p className="font-display text-xl sm:text-2xl font-extrabold text-[#07492A]">
            Our vision is simple: to make the world a little greener, one thoughtfully nurtured plant at a time.
          </p>
          <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#27B573]">
            Lushio — Growing Towards a Greener Tomorrow.
          </p>
        </div>
      </section>

      {/* OUR MISSION (Deep Green Section) */}
      <section className="bg-[#07492A] text-white clip-elliptical-bowl py-24 sm:py-32 px-5 sm:px-8 shadow-2xl">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="space-y-4 max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D2E023]">
              Our Mission
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
              Making Exceptional Plant Care Simple, Effective and Meaningful.
            </h2>
            <p className="text-sm sm:text-base text-white/85 leading-relaxed">
              At Lushio, our mission is to redefine everyday plant care through premium-quality solutions, scientific innovation and thoughtfully developed, nature-inspired formulations.
            </p>
            <p className="text-sm sm:text-base text-white/85 leading-relaxed">
              We strive to bridge the gap between modern plant science and everyday gardening by creating solutions that make nurturing plants easier, more effective and more rewarding. We believe that every plant deserves the right care, every green space has the potential to flourish and every individual should have access to the knowledge and solutions needed to nurture nature confidently.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {missionCommitments.map((item) => (
              <div
                key={item.num}
                className="bg-white/10 backdrop-blur-md rounded-[28px] p-6 sm:p-8 border border-white/15 space-y-3"
              >
                <span className="font-mono text-xs font-bold text-[#D2E023]">{item.num}</span>
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Growing Together with Nature */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 py-24 space-y-6">
        <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#07492A]">
          Growing Together with Nature
        </h2>
        <div className="space-y-4 text-sm sm:text-base text-[#07492A]/85 leading-relaxed max-w-3xl">
          <p>
            Our commitment goes beyond developing plant-care products. We aim to empower people with better plant-care experiences, encourage a culture of gardening and inspire a deeper appreciation for the natural world.
          </p>
          <p>
            Through continuous innovation, purposeful solutions and an unwavering passion for plant wellness, we strive to make exceptional plant care a natural part of everyday life.
          </p>
        </div>

        <div className="pt-2 space-y-1">
          <p className="font-display text-lg sm:text-xl font-extrabold text-[#07492A]">
            At Lushio, every solution begins with one intention — to help nature flourish, beautifully.
          </p>
          <p className="text-sm font-bold text-[#27B573] uppercase tracking-wider">
            Lushio — Nurturing Nature. Elevating Living.
          </p>
        </div>

        <div className="pt-4 flex flex-wrap gap-3">
          <Link
            href="/philosophy"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#07492A] text-white text-xs sm:text-sm font-bold uppercase tracking-wider hover:bg-[#0B4A3A] transition-colors"
          >
            <span>Explore Our Philosophy</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D2E023] text-[#07492A] text-xs sm:text-sm font-bold uppercase tracking-wider hover:bg-[#c5d320] transition-colors"
          >
            <span>About Lushio</span>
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

