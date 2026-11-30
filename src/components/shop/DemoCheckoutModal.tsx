"use client";

import React, { useState } from "react";
import Image from "next/image";
import confetti from "canvas-confetti";
import { X, CheckCircle2, ShieldAlert, Sparkles, CreditCard, Smartphone, Building, ArrowLeft } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function DemoCheckoutModal() {
  const { isCheckoutOpen, closeCheckout, items, subtotal, clearCart } = useCart();
  const [step, setStep] = useState<"form" | "confirmed">("form");
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [formData, setFormData] = useState({
    name: "Aarav Sharma",
    email: "aarav@example.com",
    address: "Flat 402, Green Acre Residences, Kalyani Nagar",
    city: "Pune",
    pincode: "411006",
  });
  const [demoOrderId, setDemoOrderId] = useState("");

  if (!isCheckoutOpen) return null;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const orderNum = `LSH-DEMO-${Math.floor(100000 + Math.random() * 900000)}`;
    setDemoOrderId(orderNum);
    setStep("confirmed");

    // Launch celebratory confetti fireworks
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#D2E023", "#27B573", "#07492A", "#FFF4F1"],
      });
    } catch (e) {
      // fallback
    }

    clearCart();
  };

  const handleResetAndClose = () => {
    setStep("form");
    closeCheckout();
  };

  return (
    <div className="fixed inset-0 z-[210] overflow-y-auto flex items-center justify-center p-4 sm:p-6" role="dialog">
      {/* Backdrop */}
      <div
        onClick={handleResetAndClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-md transition-opacity"
      />

      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-[24px] sm:rounded-[32px] shadow-2xl border border-[#07492A]/10 z-10">
        {/* Top Disclaimer Header */}
        <div className="bg-[#D2E023] px-6 py-2.5 flex items-center justify-between text-[#07492A]">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
            <ShieldAlert className="w-4 h-4" />
            <span>Interactive Demo Checkout — No Real Charge</span>
          </div>
          <button
            onClick={handleResetAndClose}
            className="p-1 rounded-full hover:bg-black/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {step === "form" ? (
          <form onSubmit={handlePlaceOrder} className="p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-[#07492A]/10 pb-4">
              <div className="flex items-center gap-4">
                <Image
                  src="/images/brand/lushio_logo_dark.png"
                  alt="Lushio"
                  width={120}
                  height={54}
                  className="h-9 w-auto object-contain"
                />
                <div>
                  <h3 className="font-display text-xl font-extrabold text-[#07492A]">
                    Checkout Simulation
                  </h3>
                  <p className="text-xs text-[#07492A]/60">
                    Sample order placement for your botanical care.
                  </p>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs text-[#07492A]/60">Total Demo</span>
                <div className="text-xl font-extrabold text-[#07492A]">₹{subtotal}</div>
              </div>
            </div>

            {/* Address Form */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#07492A]">
                1. Shipping Address (Demo)
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#07492A]/15 text-base sm:text-sm outline-none focus:border-[#27B573]"
                />
                <input
                  type="email"
                  required
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#07492A]/15 text-base sm:text-sm outline-none focus:border-[#27B573]"
                />
                <input
                  type="text"
                  required
                  placeholder="Street Address"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full sm:col-span-2 px-4 py-2.5 rounded-xl border border-[#07492A]/15 text-base sm:text-sm outline-none focus:border-[#27B573]"
                />
                <input
                  type="text"
                  required
                  placeholder="City"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#07492A]/15 text-base sm:text-sm outline-none focus:border-[#27B573]"
                />
                <input
                  type="text"
                  required
                  placeholder="PIN Code"
                  value={formData.pincode}
                  onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#07492A]/15 text-base sm:text-sm outline-none focus:border-[#27B573]"
                />
              </div>
            </div>

            {/* Demo Payment Selector */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#07492A]">
                2. Demo Payment Method (Simulation)
              </h4>
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("upi")}
                  className={`p-3 rounded-2xl border text-left flex flex-col items-center justify-center text-center transition-all ${
                    paymentMethod === "upi"
                      ? "border-[#27B573] bg-[#27B573]/10 text-[#07492A] font-semibold"
                      : "border-gray-200 text-gray-600 hover:border-gray-300"
                  }`}
                >
                  <Smartphone className="w-5 h-5 mb-1 text-[#27B573]" />
                  <span className="text-xs">Demo UPI</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod("card")}
                  className={`p-3 rounded-2xl border text-left flex flex-col items-center justify-center text-center transition-all ${
                    paymentMethod === "card"
                      ? "border-[#27B573] bg-[#27B573]/10 text-[#07492A] font-semibold"
                      : "border-gray-200 text-gray-600 hover:border-gray-300"
                  }`}
                >
                  <CreditCard className="w-5 h-5 mb-1 text-[#07492A]" />
                  <span className="text-xs">Demo Card</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod("net")}
                  className={`p-3 rounded-2xl border text-left flex flex-col items-center justify-center text-center transition-all ${
                    paymentMethod === "net"
                      ? "border-[#27B573] bg-[#27B573]/10 text-[#07492A] font-semibold"
                      : "border-gray-200 text-gray-600 hover:border-gray-300"
                  }`}
                >
                  <Building className="w-5 h-5 mb-1 text-[#0B4A3A]" />
                  <span className="text-xs">Demo NetBank</span>
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-[#07492A]/10 flex items-center justify-between">
              <button
                type="button"
                onClick={closeCheckout}
                className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#07492A]/60 hover:text-[#07492A]"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Return to Bag</span>
              </button>

              <button
                type="submit"
                className="py-3 px-8 rounded-full bg-[#0B4A3A] hover:bg-[#073A2E] text-white font-bold text-xs uppercase tracking-wider shadow-lg active:scale-95 transition-all"
              >
                Simulate Demo Order (₹{subtotal})
              </button>
            </div>
          </form>
        ) : (
          /* Confirmation Screen */
          <div className="p-8 text-center space-y-6">
            <div className="w-24 h-12 mx-auto flex items-center justify-center">
              <Image
                src="/images/brand/lushio_logo_dark.png"
                alt="Lushio Logo"
                width={130}
                height={58}
                className="h-10 w-auto object-contain"
              />
            </div>
            <div className="w-16 h-16 mx-auto rounded-full bg-[#27B573]/20 flex items-center justify-center text-[#27B573]">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#27B573]">
                Demo Order Placed Successfully
              </span>
              <h3 className="font-display text-3xl font-extrabold text-[#07492A] mt-1">
                Thank You, {formData.name}!
              </h3>
              <p className="text-sm text-[#07492A]/70 max-w-md mx-auto mt-2">
                Your botanical demo order has been logged in this demonstration session.
              </p>
            </div>

            <div className="bg-[#FFF4F1] p-5 rounded-24 max-w-md mx-auto text-left text-xs space-y-2 border border-[#07492A]/8">
              <div className="flex justify-between">
                <span className="text-[#07492A]/60">Order Reference:</span>
                <span className="font-mono font-bold text-[#07492A]">{demoOrderId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#07492A]/60">Destination:</span>
                <span className="font-semibold text-[#07492A]">{formData.city}, {formData.pincode}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#07492A]/60">Method:</span>
                <span className="uppercase text-[#07492A]">Simulated {paymentMethod}</span>
              </div>
              <div className="flex justify-between border-t border-[#07492A]/10 pt-2 font-bold text-sm text-[#07492A]">
                <span>Total Simulated:</span>
                <span>₹{subtotal}</span>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={handleResetAndClose}
                className="py-3 px-8 rounded-full bg-[#0B4A3A] hover:bg-[#073A2E] text-white font-bold text-xs uppercase tracking-wider shadow-lg active:scale-95 transition-all"
              >
                Back to Lushio Experience
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
