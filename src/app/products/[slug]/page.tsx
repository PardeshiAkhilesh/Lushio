"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Plus,
  Minus,
  Star,
  Check,
  Copy,
  ShoppingBag,
} from "lucide-react";
import { getProductBySlug } from "@/config/catalogProducts";
import { useCart } from "@/context/CartContext";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/shop/CartDrawer";
import DemoCheckoutModal from "@/components/shop/DemoCheckoutModal";

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const product = getProductBySlug(params?.slug || "");
  const { addItem, openCart, openCheckout } = useCart();

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [pincode, setPincode] = useState("");
  const [deliveryMsg, setDeliveryMsg] = useState<string | null>(null);
  const [isGift, setIsGift] = useState(false);
  const [giftNote, setGiftNote] = useState("");
  const [specsOpen, setSpecsOpen] = useState(false);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [reviewSort, setReviewSort] = useState<"recent" | "highest">("recent");
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [addedFeedback, setAddedFeedback] = useState(false);

  if (!product) {
    return (
      <main className="min-h-screen bg-[#FFF4F1] text-[#07492A] flex flex-col items-center justify-center p-6">
        <Header />
        <div className="text-center space-y-4 mt-24">
          <h1 className="font-display text-3xl font-extrabold">Product not found</h1>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#07492A] text-white text-sm font-bold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Lushio</span>
          </Link>
        </div>
      </main>
    );
  }

  const handleCheckPincode = (e: React.FormEvent) => {
    e.preventDefault();
    if (pincode.trim().length < 6) {
      setDeliveryMsg("Please enter a valid 6-digit PIN code.");
      return;
    }
    setDeliveryMsg(`Estimated delivery to ${pincode} in 2–4 business days.`);
  };

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: `${product.slug}-standard`,
        slug: product.slug,
        name: product.name,
        editorialTitle: product.category,
        optionLabel: product.options[0]?.label || "Standard",
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.image,
        category: product.category,
        addOns: [],
      });
    }
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1500);
    openCart();
  };

  const handleBuyNow = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: `${product.slug}-standard`,
        slug: product.slug,
        name: product.name,
        editorialTitle: product.category,
        optionLabel: product.options[0]?.label || "Standard",
        price: product.price,
        originalPrice: product.originalPrice,
        image: product.image,
        category: product.category,
        addOns: [],
      });
    }
    openCheckout();
  };

  const sortedReviews = [...product.reviews].sort((a, b) =>
    reviewSort === "highest" ? b.rating - a.rating : 0
  );

  return (
    <main className="min-h-screen bg-[#FFF4F1] text-[#07492A] pt-20 sm:pt-28 md:pt-32">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {/* Breadcrumb */}
        <div className="mb-6 flex items-center gap-2 text-xs sm:text-sm text-[#07492A]/70">
          <Link href="/" className="hover:text-[#07492A] flex items-center gap-1 font-medium">
            <ArrowLeft className="w-4 h-4" />
            <span>Home</span>
          </Link>
          <span>/</span>
          <span className="font-semibold text-[#07492A]">{product.category}</span>
          <span>/</span>
          <span className="truncate max-w-[200px] sm:max-w-md">{product.name}</span>
        </div>

        {/* Top 2-Column Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Image Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative w-full aspect-square bg-white rounded-[24px] sm:rounded-[32px] overflow-hidden shadow-sm border border-[#07492A]/10">
              {product.badge && (
                <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-[#27B573] text-white text-xs font-bold shadow-sm">
                  ✦ {product.badge}
                </span>
              )}
              <Image
                src={product.gallery[selectedImageIdx] || product.image}
                alt={product.name}
                fill
                priority
                className="object-contain p-4"
              />
            </div>

            {/* Thumbnail Strip */}
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() =>
                  setSelectedImageIdx((prev) =>
                    prev === 0 ? product.gallery.length - 1 : prev - 1
                  )
                }
                aria-label="Previous image"
                className="w-8 h-8 rounded-full border border-[#07492A]/20 flex items-center justify-center text-[#07492A] hover:bg-[#07492A] hover:text-white transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2.5 overflow-x-auto py-1">
                {product.gallery.map((imgSrc, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIdx(idx)}
                    className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-white border-2 transition-all flex-shrink-0 ${
                      selectedImageIdx === idx
                        ? "border-[#07492A] shadow-md"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <Image src={imgSrc} alt={`${product.name} ${idx + 1}`} fill className="object-cover" />
                  </button>
                ))}
              </div>

              <button
                onClick={() =>
                  setSelectedImageIdx((prev) => (prev + 1) % product.gallery.length)
                }
                aria-label="Next image"
                className="w-8 h-8 rounded-full border border-[#07492A]/20 flex items-center justify-center text-[#07492A] hover:bg-[#07492A] hover:text-white transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Column: Product Info & Actions */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-[#07492A] leading-tight">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mt-2.5 text-sm">
                <Star className="w-4 h-4 fill-[#27B573] text-[#27B573]" />
                <span className="font-bold">{product.rating.toFixed(1)}</span>
                <span className="text-[#07492A]/60">({product.reviewsCount} reviews)</span>
              </div>

              {/* Price */}
              <div className="mt-4">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-3xl font-extrabold text-[#07492A]">
                    ₹{product.price}
                  </span>
                  <span className="text-base text-[#07492A]/45 line-through">
                    ₹{product.originalPrice}
                  </span>
                </div>
                <p className="text-xs text-[#07492A]/60 mt-0.5">(Incl. of all taxes)</p>
              </div>
            </div>

            {/* Delivery Estimate */}
            <div className="space-y-2">
              <label className="text-sm font-bold text-[#07492A] block">
                Delivery Estimate
              </label>
              <form onSubmit={handleCheckPincode} className="flex items-center max-w-xs bg-white rounded-xl border border-[#07492A]/15 overflow-hidden">
                <input
                  type="text"
                  maxLength={6}
                  placeholder="Enter PIN code"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))}
                  className="flex-1 px-4 py-2.5 text-base sm:text-sm outline-none bg-transparent"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 text-xs sm:text-sm font-bold text-[#27B573] hover:text-[#07492A] transition-colors"
                >
                  Check
                </button>
              </form>
              {deliveryMsg && (
                <p className="text-xs font-medium text-[#27B573]">{deliveryMsg}</p>
              )}
            </div>

            {/* Gift Option */}
            <div className="space-y-2">
              <label className="inline-flex items-center gap-2.5 cursor-pointer text-sm text-[#07492A]/85">
                <input
                  type="checkbox"
                  checked={isGift}
                  onChange={(e) => setIsGift(e.target.checked)}
                  className="w-4 h-4 accent-[#07492A] rounded"
                />
                <span>Make this a gift • Add a hand-written note free</span>
              </label>
              {isGift && (
                <input
                  type="text"
                  placeholder="Write your gift message..."
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#07492A]/15 text-base sm:text-sm outline-none"
                />
              )}
            </div>

            {/* Quantity + Add to Cart + Buy It Now */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 pt-1">
              <div className="flex items-center border border-[#07492A]/20 rounded-xl bg-white">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="px-3.5 py-3 text-[#07492A] hover:bg-[#07492A]/5 transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 font-bold text-sm">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="px-3.5 py-3 text-[#07492A] hover:bg-[#07492A]/5 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className="flex-1 py-3.5 px-6 rounded-xl bg-[#07492A] hover:bg-[#0B4A3A] text-white text-xs sm:text-sm font-extrabold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-md active:scale-95"
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4 text-[#D2E023]" />
                    <span>Added!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>ADD TO CART</span>
                  </>
                )}
              </button>

              <button
                onClick={handleBuyNow}
                className="flex-1 py-3.5 px-6 rounded-xl border-2 border-[#07492A] text-[#07492A] hover:bg-[#D2E023] hover:border-[#D2E023] text-xs sm:text-sm font-extrabold uppercase tracking-wider transition-all active:scale-95"
              >
                BUY IT NOW
              </button>
            </div>

            {/* Offers for you */}
            <div className="space-y-2.5 pt-2">
              <h3 className="text-sm font-bold text-[#07492A]">Offers for you:</h3>
              <div className="rounded-2xl border border-dashed border-[#27B573]/50 bg-white/80 divide-y divide-[#07492A]/10">
                {product.offers.map((offer, idx) => (
                  <div
                    key={idx}
                    className="px-4 py-3 flex items-center justify-between gap-4 text-xs sm:text-sm"
                  >
                    <span className="font-medium text-[#07492A]">{offer.title}</span>
                    {offer.code ? (
                      <button
                        onClick={() => {
                          navigator.clipboard?.writeText(offer.code!);
                          setCopiedCode(offer.code!);
                          setTimeout(() => setCopiedCode(null), 1500);
                        }}
                        className="flex items-center gap-1.5 font-mono font-bold text-[#07492A] hover:text-[#27B573] flex-shrink-0"
                      >
                        <span>{copiedCode === offer.code ? "Copied!" : offer.code}</span>
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <span className="text-xs text-[#07492A]/50 flex-shrink-0">
                        {offer.note}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* About The Product */}
            <div className="space-y-3 pt-2">
              <h3 className="font-display text-lg font-extrabold text-[#07492A]">
                About The Product
              </h3>
              <ul className="space-y-2.5 text-sm text-[#07492A]/80 leading-relaxed list-disc pl-5">
                {product.aboutBullets.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Lower Section: Product Specifications Bar */}
        <div className="mt-14">
          <button
            onClick={() => setSpecsOpen(!specsOpen)}
            className="w-full px-6 py-4 rounded-xl bg-[#07492A] text-white flex items-center justify-between font-display font-bold text-base sm:text-lg shadow-md hover:bg-[#0B4A3A] transition-colors"
            aria-expanded={specsOpen}
          >
            <span>Product Specifications</span>
            {specsOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
          </button>

          {specsOpen && (
            <div className="mt-2 bg-white rounded-2xl p-6 border border-[#07492A]/10 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {product.specifications.map((spec, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-[#FFF4F1]/60">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#07492A]/55">
                    {spec.label}
                  </div>
                  <div className="text-sm font-bold text-[#07492A] mt-0.5">{spec.value}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* FAQs Section */}
        <div className="mt-14 space-y-4">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#07492A]">
            FAQs
          </h2>
          <div className="bg-white rounded-2xl border border-[#07492A]/10 divide-y divide-[#07492A]/10 overflow-hidden">
            {product.faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={idx}>
                  <button
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-[#07492A] hover:bg-[#FFF4F1]/40 transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 flex-shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-4 text-xs sm:text-sm text-[#07492A]/75 leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Ratings & Reviews */}
        <div className="mt-14 pb-16 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#07492A]">
              Ratings & Reviews
            </h2>
            <select
              value={reviewSort}
              onChange={(e) => setReviewSort(e.target.value as "recent" | "highest")}
              className="px-4 py-2 rounded-full border border-[#07492A]/20 bg-white text-xs sm:text-sm font-semibold text-[#07492A] outline-none self-start sm:self-auto"
            >
              <option value="recent">Most Recent</option>
              <option value="highest">Highest Rated</option>
            </select>
          </div>

          <div className="bg-white rounded-2xl border border-[#07492A]/10 divide-y divide-[#07492A]/10">
            {sortedReviews.map((rev) => (
              <div key={rev.id} className="p-6 space-y-2">
                <div className="flex items-center gap-1 text-[#27B573]">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < rev.rating ? "fill-[#27B573] text-[#27B573]" : "text-[#07492A]/20"
                      }`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-[#07492A]">{rev.author}</span>
                  {rev.verified && (
                    <span className="px-2 py-0.5 rounded-full bg-[#07492A] text-white text-[10px] font-bold">
                      Verified
                    </span>
                  )}
                </div>
                <div className="text-xs text-[#07492A]/50">{rev.date}</div>
                <h4 className="font-bold text-base text-[#07492A] pt-1">{rev.title}</h4>
                <p className="text-sm text-[#07492A]/75 leading-relaxed">{rev.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
      <CartDrawer />
      <DemoCheckoutModal />
    </main>
  );
}
