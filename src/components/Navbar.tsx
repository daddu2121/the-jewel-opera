"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { ChevronDown, Search, Heart } from "lucide-react";
import Logo from "./Logo";
import { CATEGORIES, MaterialCategory } from "@/data/products";

interface NavbarProps {
  onOpenBooking: (category?: string) => void;
  wishlistCount: number;
  onOpenWishlist: () => void;
  activeCategory: string;
  onSelectCategory: (cat: string) => void;
}

export default function Navbar({
  onOpenBooking,
  wishlistCount = 0,
  onOpenWishlist,
  activeCategory,
  onSelectCategory,
}: NavbarProps) {
  const [shopMenuOpen, setShopMenuOpen] = useState(false);
  const shopMenuRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (shopMenuRef.current && !shopMenuRef.current.contains(event.target as Node)) {
        setShopMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleCategorySelect = (cat: string) => {
    onSelectCategory(cat);
    setShopMenuOpen(false);
    const el = document.getElementById("catalog");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleScrollTo = (id: string) => {
    setShopMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-[#E5E9EB] shadow-xs">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-8 lg:px-12 h-18 sm:h-20 flex items-center justify-between relative">
        
        {/* ─── 1. LEFT NAVIGATION: Shop, About Us, Search ─── */}
        <div className="flex items-center gap-6 sm:gap-8 font-sans text-xs sm:text-[13px] tracking-wide text-[#2B2B2B]" ref={shopMenuRef}>
          {/* Shop with Dropdown Flyout */}
          <div className="relative">
            <button
              onClick={() => setShopMenuOpen(!shopMenuOpen)}
              className={`flex items-center gap-1.5 py-2 font-medium transition-colors cursor-pointer hover:text-[#063F52] ${
                shopMenuOpen ? "text-[#063F52] font-semibold" : "text-[#2B2B2B]"
              }`}
              aria-expanded={shopMenuOpen}
            >
              <span>Shop</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${shopMenuOpen ? "rotate-180" : ""}`} />
            </button>

            {/* Simple White Dropdown Menu */}
            {shopMenuOpen && (
              <div className="absolute top-full left-0 mt-2 w-64 bg-white border border-[#E5E9EB] shadow-xl rounded-xl py-3 px-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="px-3 py-1.5 text-[10px] uppercase font-bold tracking-widest text-[#8E8E98] border-b border-[#F0F2F4] mb-1">
                  Collections &amp; Universes
                </div>

                <button
                  onClick={() => handleCategorySelect("all")}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-xs sm:text-[13px] transition-colors cursor-pointer ${
                    activeCategory === "all"
                      ? "bg-[#063F52] text-[#E5C158] font-semibold"
                      : "text-[#2B2B2B] hover:bg-[#FDFBF7] hover:text-[#063F52]"
                  }`}
                >
                  All Pieces (23)
                </button>

                {CATEGORIES.map((cat: MaterialCategory) => {
                  const isActive = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => handleCategorySelect(cat)}
                      className={`w-full text-left px-3 py-2.5 rounded-lg text-xs sm:text-[13px] transition-colors cursor-pointer ${
                        isActive
                          ? "bg-[#063F52] text-[#E5C158] font-semibold"
                          : "text-[#2B2B2B] hover:bg-[#FDFBF7] hover:text-[#063F52]"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}

                <div className="border-t border-[#F0F2F4] mt-2 pt-2">
                  <button
                    onClick={() => handleScrollTo("cuts")}
                    className="w-full text-left px-3 py-2 text-xs text-[#5A5A62] hover:text-[#063F52] hover:bg-[#FDFBF7] rounded-lg transition-colors"
                  >
                    GIA Diamond Cuts &amp; 4Cs
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* About Us */}
          <button
            onClick={() => handleScrollTo("founder")}
            className="hidden sm:inline-block hover:text-[#063F52] transition-colors cursor-pointer"
          >
            About Us
          </button>

          {/* Search */}
          <button
            onClick={() => handleScrollTo("catalog")}
            className="flex items-center gap-1.5 hover:text-[#063F52] transition-colors cursor-pointer"
          >
            <Search className="w-3.5 h-3.5 text-[#5A5A62]" />
            <span className="hidden sm:inline">Search</span>
          </button>
        </div>

        {/* ─── 2. CENTER: Bold Brand Masthead With Logo ─── */}
        <div className="absolute left-1/2 -translate-x-1/2 text-center pointer-events-auto">
          <Link
            href="/"
            className="flex items-center justify-center gap-2.5 sm:gap-3.5 group cursor-pointer"
          >
            <div className="shrink-0 transition-transform duration-300 group-hover:scale-105">
              <Logo size={40} className="w-8 h-8 sm:w-10 sm:h-10 lg:w-11 lg:h-11" />
            </div>
            <div className="flex flex-col items-start text-left">
              <span className="font-serif text-lg sm:text-2xl md:text-3xl lg:text-[32px] tracking-[0.2em] uppercase text-[#111111] font-normal leading-none transition-colors group-hover:text-[#063F52]">
                THE JEWEL OPERA
              </span>
              <span className="font-sans text-[7.5px] sm:text-[9.5px] tracking-[0.38em] uppercase text-[#D4AF37] font-semibold mt-0.5 sm:mt-1">
                BY SNEHA PAREKH
              </span>
            </div>
          </Link>
        </div>

        {/* ─── 3. RIGHT NAVIGATION: Socials (Insta, FB, WhatsApp), Contact Us, Wishlist ─── */}
        <div className="flex items-center gap-3.5 sm:gap-6 font-sans text-xs sm:text-[13px] tracking-wide text-[#2B2B2B]">
          
          {/* Social Logotypes: Instagram, Facebook, WhatsApp */}
          <div className="flex items-center gap-2 sm:gap-3 text-[#2B2B2B]">
            {/* Instagram */}
            <a
              href="https://instagram.com/thejewelopera"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram @thejewelopera"
              className="p-1.5 text-[#2B2B2B] hover:text-[#E1306C] hover:scale-110 transition-all cursor-pointer"
              title="Instagram: @thejewelopera"
            >
              <svg className="w-4 h-4 sm:w-[18px] sm:h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </a>

            {/* Facebook */}
            <a
              href="https://facebook.com/thejewelopera"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook: The Jewel Opera"
              className="p-1.5 text-[#2B2B2B] hover:text-[#1877F2] hover:scale-110 transition-all cursor-pointer"
              title="Facebook: The Jewel Opera"
            >
              <svg className="w-4 h-4 sm:w-[18px] sm:h-[18px]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/919823000000?text=Hello%20Sneha%20Parekh,%20I%20would%20like%20to%20enquire%20about%20The%20Jewel%20Opera%20collections"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Concierge"
              className="p-1.5 text-[#2B2B2B] hover:text-[#25D366] hover:scale-110 transition-all cursor-pointer"
              title="WhatsApp: The Jewel Opera Concierge"
            >
              <svg className="w-4 h-4 sm:w-[18px] sm:h-[18px]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
              </svg>
            </a>
          </div>

          <div className="h-4 w-px bg-[#E5E9EB] hidden sm:block" />

          {/* Contact Us */}
          <button
            onClick={() => onOpenBooking()}
            className="hidden md:inline-block hover:text-[#063F52] transition-colors cursor-pointer font-medium"
          >
            Contact Us
          </button>

          {/* Wishlist */}
          <button
            onClick={onOpenWishlist}
            className="flex items-center gap-1.5 hover:text-[#063F52] transition-colors cursor-pointer py-1"
            aria-label="Wishlist"
          >
            <Heart className={`w-4 h-4 ${wishlistCount > 0 ? "text-[#063F52] fill-[#063F52]" : "text-[#5A5A62]"}`} />
            <span className="font-medium">Wishlist({wishlistCount})</span>
          </button>
        </div>

      </div>
    </header>
  );
}
