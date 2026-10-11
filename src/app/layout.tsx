import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Jewel Opera | Bespoke Fine Jewelry Atelier by Sneha Parekh",
  description:
    "Curated fine jewelry, handcrafted solitaire ensembles, and contemporary heirloom creations. Bespoke designs, 18K hallmarked gold, IGI certified diamonds. Private atelier in Nagpur.",
  keywords:
    "fine jewelry, bespoke jewelry, diamonds, emeralds, gold, Nagpur jewelry, Sneha Parekh, The Jewel Opera, handcrafted jewelry, solitaire, heirloom jewelry",
  openGraph: {
    title: "The Jewel Opera | Bespoke Fine Jewelry Atelier",
    description: "Where Timeless Heritage Meets Flawless Craftsmanship",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${montserrat.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-[#FAFAF8] text-[#111111] antialiased">
        {children}
      </body>
    </html>
  );
}
