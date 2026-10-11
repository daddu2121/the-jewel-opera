"use client";

import { useState } from "react";
import ProductCard from "./ProductCard";
import { JEWELRY_ITEMS, CATEGORY_TABS, JewelryItem } from "@/lib/data";

interface CategoryGridProps {
  onViewDetails: (item: JewelryItem) => void;
  onEnquire: (item: JewelryItem) => void;
}

export default function CategoryGrid({
  onViewDetails,
  onEnquire,
}: CategoryGridProps) {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const displayItems =
    selectedCategory === "all"
      ? JEWELRY_ITEMS
      : JEWELRY_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section id="portfolio" className="py-20 lg:py-28 bg-transparent border-b border-[#EAE8E3]">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="font-sans text-[11px] font-semibold tracking-[0.3em] uppercase text-[#C2A676] block mb-2">
            THE ATELIER ARCHIVE
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#111111] font-light uppercase tracking-[0.06em] mb-4">
            Curated Fine Creations
          </h2>
          <div className="w-16 h-px bg-[#111111] rounded-full mx-auto mb-4" />
          <p className="font-sans text-xs sm:text-sm text-[#5A5A62] tracking-wider leading-relaxed">
            Each creation is individually handcrafted in Nagpur with certified conflict-free natural diamonds, 18K/22K & Platinum metallurgy, and bespoke karigar precision.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-center flex-wrap gap-2.5 sm:gap-3 mb-14">
          {CATEGORY_TABS.map((tab) => {
            const isActive = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedCategory(tab.id)}
                className={`font-sans text-[11px] tracking-[0.2em] uppercase py-2.5 px-6 rounded-full transition-all duration-300 cursor-pointer shadow-xs ${
                  isActive
                    ? "bg-[#111111] text-white border border-[#111111] shadow-sm"
                    : "bg-white/85 text-[#5A5A62] hover:text-[#111111] hover:border-[#C2A676] border border-[#EAE8E3] backdrop-blur-xs"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {displayItems.map((item) => (
            <ProductCard
              key={item.id}
              item={item}
              onViewDetails={onViewDetails}
              onEnquire={onEnquire}
            />
          ))}
        </div>

        {/* Exhibition Footer Micro-Notice */}
        <div className="mt-16 text-center border-t border-[#F0EFEA] pt-8">
          <p className="font-sans text-xs text-[#8E8E98] tracking-widest uppercase">
            Viewing {displayItems.length} Archived Pieces · Custom Carat Weights & Gemstones Available Upon Request
          </p>
        </div>

      </div>
    </section>
  );
}
