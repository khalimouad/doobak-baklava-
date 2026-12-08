import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { OrderProvider } from "@/context/OrderContext";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Doobak Baklava — Artisan Persian Baklava & Sweets in Dubai",
  description:
    "Handcrafted Persian baklava, freshly baked Kunafa, and luxury gift boxes crafted daily in Dubai with forty layers of crisp phyllo, first-harvest Iranian pistachios, and saffron honey. Est. 1994.",
  keywords: [
    "Doobak Baklava",
    "Persian Baklava Dubai",
    "Artisan Baklava",
    "Iranian Pistachio Baklava",
    "Luxury Baklava Gift Box Dubai",
    "Fresh Kunafa Dubai",
  ],
  openGraph: {
    title: "Doobak Baklava — Forty Layers of Golden Persian Craft",
    description:
      "Authentic handmade Persian baklava and freshly baked Kunafa crafted daily in Dubai since 1994.",
    type: "website",
    locale: "en_AE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#060D1A] text-[#F6F0E4] selection:bg-[#D4A847]/30 selection:text-[#F6F0E4]">
        <OrderProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </OrderProvider>
      </body>
    </html>
  );
}
