"use client";

import Link from "next/link";
import Image from "next/image";
import Logo from "./Logo";

export default function Navbar() {
  return (
    <header className="relative w-full overflow-hidden border-b border-[#EAE8E3] py-8 sm:py-10 bg-[#F7F6F2]">
      {/* ─── Aesthetic Jewelry Background (Reduced Brightness & Elegant Opacity) ─── */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1800&q=85"
          alt="High Jewelry Aesthetic Texture"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-20 filter brightness-75 contrast-125 pointer-events-none scale-105"
        />
        {/* Soft Pearlescent Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAFAF8]/75 via-[#FAFAF8]/65 to-[#FAFAF8]/85" />
      </div>

      <div className="relative z-10 max-w-screen-2xl mx-auto px-6 flex items-center justify-center">
        {/* Sole Centered Brand Identity: Logo + Brand Name */}
        <Link
          href="/"
          className="flex flex-col items-center justify-center text-center group cursor-pointer"
        >
          {/* Official Gold Solitaire & TJ Monogram Logo */}
          <div className="mb-2.5 drop-shadow-[0_2px_8px_rgba(194,166,118,0.25)] group-hover:scale-105 transition-transform duration-300">
            <Logo size={54} />
          </div>

          {/* Brand Name Typography */}
          <span className="font-serif text-2xl sm:text-3xl lg:text-[33px] tracking-[0.28em] uppercase text-[#111111] font-light leading-tight drop-shadow-xs group-hover:text-[#C2A676] transition-colors">
            THE JEWEL OPERA
          </span>

          {/* Atelier Subtitle */}
          <span className="font-sans text-[10px] sm:text-[11.5px] tracking-[0.42em] uppercase text-[#6B6B75] mt-1 font-medium">
            ATELIER SNEHA PAREKH
          </span>
        </Link>
      </div>
    </header>
  );
}
