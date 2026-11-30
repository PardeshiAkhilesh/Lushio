"use client";

import React from "react";
import Image from "next/image";
import { X, Plus, Minus, Trash2, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    subtotal,
    totalSavings,
    totalItemsCount,
    openCheckout,
  } = useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] overflow-hidden" role="dialog" aria-label="Shopping Bag">
      {/* Backdrop */}
      <div
        onClick={closeCart}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-3 sm:pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between rounded-l-[28px] sm:rounded-l-[32px] overflow-hidden border-l border-[#07492A]/10">
          {/* Header */}
          <div className="p-4.5 sm:p-6 border-b border-[#07492A]/10 flex items-center justify-between bg-[#FFF4F1]/60">
            <div className="flex items-center gap-3">
              <Image
                src="/images/brand/lushio_logo_dark.png"
                alt="Lushio Logo"
                width={110}
                height={50}
                className="h-7 w-auto object-contain"
              />
              <span className="font-display text-lg font-bold text-[#07492A] border-l border-[#07492A]/20 pl-2.5">
                Bag
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[#07492A] text-white text-xs font-bold">
                {totalItemsCount}
              </span>
            </div>
            <button
              onClick={closeCart}
              className="p-2 rounded-full text-[#07492A]/70 hover:text-[#07492A] hover:bg-[#07492A]/5 transition-colors"
              aria-label="Close Bag"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-24 h-12 mx-auto flex items-center justify-center opacity-70">
                  <Image
                    src="/images/brand/lushio_logo_dark.png"
                    alt="Lushio"
                    width={120}
                    height={54}
                    className="w-full h-full object-contain"
                  />
                </div>
                <h4 className="font-editorial text-xl font-bold text-[#07492A]">
                  Your bag is currently empty
                </h4>
                <p className="text-sm text-[#07492A]/60 max-w-xs mx-auto">
                  Explore our six product universes and discover elevated plant care rituals.
                </p>
                <button
                  onClick={closeCart}
                  className="px-6 py-2.5 rounded-full bg-[#0B4A3A] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#073A2E] transition-all"
                >
                  Explore Products
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-24 bg-[#FFF4F1]/40 border border-[#07492A]/8 flex gap-4 items-center"
                >
                  {/* Thumbnail */}
                  <div className="relative w-16 h-20 flex-shrink-0 bg-white rounded-xl p-1 shadow-xs flex items-center justify-center">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-contain p-1"
                    />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <h4 className="font-editorial text-base font-bold text-[#07492A] truncate">
                        {item.name}
                      </h4>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-[#07492A]/40 hover:text-[#D93636] p-1 transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="text-xs text-[#07492A]/60 mb-2">
                      {item.optionLabel}
                    </div>

                    {/* Price and Quantity Stepper */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-bold text-sm text-[#07492A]">
                          ₹{item.price * item.quantity}
                        </span>
                        <span className="text-[10px] text-[#07492A]/40 line-through">
                          ₹{item.originalPrice * item.quantity}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 bg-white rounded-full px-2 py-0.5 border border-[#07492A]/10 shadow-xs">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="p-0.5 text-[#07492A]/70 hover:text-[#07492A]"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold text-[#07492A] min-w-4 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="p-0.5 text-[#07492A]/70 hover:text-[#07492A]"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}

            {/* Demo Notice Banner */}
            {items.length > 0 && (
              <div className="p-3.5 rounded-24 bg-[#D2E023]/20 border border-[#D2E023]/40 flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-[#07492A] flex-shrink-0" />
                <p className="text-xs text-[#07492A]/80 leading-tight">
                  <span className="font-bold">Demo Shopping Experience:</span> Demo rupee prices shown. No real payment or charge is ever processed.
                </p>
              </div>
            )}
          </div>

          {/* Footer Subtotal & Checkout CTA */}
          {items.length > 0 && (
            <div className="p-6 border-t border-[#07492A]/10 bg-white space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs text-[#07492A]/70">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                {totalSavings > 0 && (
                  <div className="flex items-center justify-between text-xs text-[#27B573] font-semibold">
                    <span>Botanical Discount Savings</span>
                    <span>-₹{totalSavings}</span>
                  </div>
                )}
                <div className="flex items-center justify-between text-xs text-[#07492A]/70">
                  <span>Shipping (Demo Standard)</span>
                  <span className="text-[#27B573] font-bold">FREE</span>
                </div>
                <div className="flex items-center justify-between text-base font-extrabold text-[#07492A] pt-2 border-t border-[#07492A]/10">
                  <span>Total (Demo)</span>
                  <span className="text-xl">₹{subtotal}</span>
                </div>
              </div>

              <button
                onClick={openCheckout}
                className="w-full py-3.5 px-6 rounded-full bg-[#0B4A3A] hover:bg-[#073A2E] text-white font-bold text-sm uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 transition-all active:scale-98"
              >
                <span>Proceed to Demo Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
