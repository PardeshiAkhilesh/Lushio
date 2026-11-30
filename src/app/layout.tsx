import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";

const bricolage = localFont({
  src: "../../public/fonts/BricolageGrotesque-800.woff2",
  variable: "--font-bricolage",
  weight: "800",
  display: "swap",
});

const outfit = localFont({
  src: "../../public/fonts/Outfit-Variable.woff2",
  variable: "--font-outfit",
  weight: "300 800",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lushio — Elevated Plant Care",
  description: "An original premium botanical care universe. Elevated nourishment, seaweed formulations, and mindful cultivation.",
  icons: {
    icon: "/images/brand/lushio_flower_white.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${bricolage.variable} ${outfit.variable}`}>
      <body className="bg-[#FFF4F1] text-[#07492A] antialiased selection:bg-[#D2E023] selection:text-[#07492A] overflow-x-hidden font-body">
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
