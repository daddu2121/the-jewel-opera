import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Jewel Opera by Sneha Parekh | Bespoke Luxury Fine Jewelry & Solitaires",
  description:
    "Every jewel has a story to tell. Adorn the Jewel Opera jewel & tell your story to the world. Founded by Sneha Parekh (Graduate Diamond Expert, GIA; 4th-generation entrepreneur). Bespoke solitaires, bridal parures, polki, and heirloom redesign from Nagpur, India.",
  keywords: [
    "The Jewel Opera",
    "Sneha Parekh",
    "Darshana Parekh",
    "Graduate Diamond Expert GIA",
    "Bespoke Jewelry Nagpur",
    "Certified Solitaire Rings",
    "Bridal Trousseau",
    "Polki Heirloom Jewelry",
    "Diamond Tennis Bracelet",
    "Emerald Choker",
    "Luxury Jewelry India"
  ].join(", "),
  openGraph: {
    title: "The Jewel Opera by Sneha Parekh | Haute Joaillerie Atelier",
    description: "Every jewel has a story to tell. Adorn the Jewel Opera jewel & tell your story to the world.",
    url: "https://thejewelopera.com",
    siteName: "The Jewel Opera",
    images: [
      {
        url: "/images/brand/logo-badge.jpg",
        width: 800,
        height: 800,
        alt: "The Jewel Opera by Sneha Parekh"
      }
    ],
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#FDFBF7] text-[#111111] antialiased selection:bg-[#D4AF37]/20 selection:text-[#063F52]">
        {children}
      </body>
    </html>
  );
}
