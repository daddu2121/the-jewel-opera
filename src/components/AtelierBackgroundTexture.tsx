"use client";

import Image from "next/image";

export default function AtelierBackgroundTexture() {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* ─── 1. Aesthetic High Jewelry Background Image Across Whole Background ─── */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=2000&q=85"
          alt="Luxury Jewelry Aesthetic Backdrop"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-60 filter brightness-85 contrast-115 scale-105"
        />
        {/* Soft Alabaster/Porcelain Veil Overlay keeping readability while showing rich jewelry details */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF9F5]/25 via-[#FAF9F5]/15 to-[#FAF9F5]/30" />
      </div>

      {/* ─── 2. Soft Warm Ambient Champagne & Platinum Light Pools ─── */}
      <div className="absolute -top-32 left-1/4 w-[550px] h-[550px] bg-[#DFBA73]/12 rounded-full blur-[130px]" />
      <div className="absolute top-1/3 -right-32 w-[650px] h-[650px] bg-[#C2A676]/14 rounded-full blur-[140px]" />
      <div className="absolute top-2/3 -left-32 w-[600px] h-[600px] bg-[#D4AF37]/10 rounded-full blur-[130px]" />
      <div className="absolute bottom-10 right-1/4 w-[500px] h-[500px] bg-[#E8E2D8]/40 rounded-full blur-[110px]" />

      {/* ─── 3. Fine Architectural Diamond Cut Watermarks ─── */}

      {/* Top Right: Octagon Nova Facet Watermark */}
      <svg
        className="absolute top-28 -right-16 w-[420px] h-[420px] text-[#C2A676] opacity-[0.09]"
        viewBox="0 0 200 200"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.85"
      >
        <polygon points="60,20 140,20 180,60 180,140 140,180 60,180 20,140 20,60" />
        <polygon points="75,45 125,45 155,75 155,125 125,155 75,155 45,125 45,75" />
        <circle cx="100" cy="100" r="38" strokeDasharray="3 3" />
        <line x1="60" y1="20" x2="100" y2="100" />
        <line x1="140" y1="20" x2="100" y2="100" />
        <line x1="180" y1="60" x2="100" y2="100" />
        <line x1="180" y1="140" x2="100" y2="100" />
        <line x1="140" y1="180" x2="100" y2="100" />
        <line x1="60" y1="180" x2="100" y2="100" />
        <line x1="20" y1="140" x2="100" y2="100" />
        <line x1="20" y1="60" x2="100" y2="100" />
      </svg>

      {/* Middle Left: Oval Nova Watermark */}
      <svg
        className="absolute top-[48%] -left-20 w-[460px] h-[460px] text-[#C2A676] opacity-[0.08]"
        viewBox="0 0 200 200"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.85"
      >
        <ellipse cx="100" cy="100" rx="75" ry="92" />
        <ellipse cx="100" cy="100" rx="46" ry="62" />
        <polygon points="100,20 160,70 160,130 100,180 40,130 40,70" />
        <line x1="100" y1="20" x2="100" y2="180" strokeDasharray="2 2" />
        <line x1="25" y1="100" x2="175" y2="100" strokeDasharray="2 2" />
      </svg>

      {/* Bottom Right: 100-Facet Decagon 10H&A Watermark */}
      <svg
        className="absolute bottom-16 -right-12 w-[480px] h-[480px] text-[#C2A676] opacity-[0.09]"
        viewBox="0 0 200 200"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.85"
      >
        <polygon points="100,15 152,32 185,74 185,126 152,168 100,185 48,168 15,126 15,74 48,32" />
        <circle cx="100" cy="100" r="54" />
        <polygon points="100,45 138,57 162,87 162,113 138,143 100,155 62,143 38,113 38,87 62,57" />
        <line x1="100" y1="15" x2="100" y2="185" strokeDasharray="2 2" />
        <line x1="15" y1="100" x2="185" y2="100" strokeDasharray="2 2" />
      </svg>
    </div>
  );
}
