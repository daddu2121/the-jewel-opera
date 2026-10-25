"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import ProductCard from "./ProductCard";
import { PRODUCTS, CATEGORIES, Product, MaterialCategory } from "@/data/products";
import { Search, SlidersHorizontal, Sparkles, X, ChevronRight } from "lucide-react";

interface CategoryGridProps {
  onViewDetails: (product: Product) => void;
  onEnquire: (product: Product) => void;
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  wishlistIds: string[];
  onToggleWishlist: (product: Product) => void;
}

const SUBCATEGORIES = [
  "All",
  "Necklaces",
  "Rings",
  "Earrings",
  "Bracelets & Kadas",
  "Mangalsutras",
  "Pendants"
];

// Curated Category Universes with high-res editorial imagery
const CATEGORY_SHOWCASE = [
  {
    category: "Diamond" as MaterialCategory,
    title: "Diamonds & Solitaires",
    subtitle: "GIA Certified · Rare Cuts",
    image: "/images/products/diamond/pink-heart-diamond-ring.jpg",
    count: 7,
  },
  {
    category: "Gold" as MaterialCategory,
    title: "Hallmarked Gold",
    subtitle: "18KT Rose & Yellow Gold · Kadas",
    image: "/images/products/gold/lattice-diamond-kadas.jpg",
    count: 6,
  },
  {
    category: "Silver & White Gold" as MaterialCategory,
    title: "Silver & White Gold",
    subtitle: "Platinum & 1920s Art Deco Glamour",
    image: "/images/products/silver-whitegold/art-deco-chandeliers.jpg",
    count: 3,
  },
  {
    category: "Bridal & Gemstones" as MaterialCategory,
    title: "Bridal & Gemstones",
    subtitle: "Ceylon Sapphires & Zambian Emeralds",
    image: "/images/products/bridal-gemstones/ceylon-sapphire-suite.jpg",
    count: 5,
  },
  {
    category: "Polki & Heirloom" as MaterialCategory,
    title: "Polki & Heirloom",
    subtitle: "Ancestral Uncut Diamonds · Heritage",
    image: "/images/products/polki-heirloom/polki-pearl-pendant.jpg",
    count: 2,
  },
];

export default function CategoryGrid({
  onViewDetails,
  onEnquire,
  selectedCategory,
  onSelectCategory,
  wishlistIds,
  onToggleWishlist,
}: CategoryGridProps) {
  const [selectedSubcategory, setSelectedSubcategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"featured" | "az" | "category">("featured");

  // Filtered and sorted products
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      // Category match
      const matchCat =
        selectedCategory === "all" || product.materialCategory === selectedCategory;

      // Subcategory match
      const matchSubcat =
        selectedSubcategory === "All" || product.subcategory === selectedSubcategory;

      // Search match
      const q = searchQuery.toLowerCase().trim();
      const matchSearch =
        !q ||
        product.title.toLowerCase().includes(q) ||
        product.metal.toLowerCase().includes(q) ||
        product.stone.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q) ||
        (product.tag && product.tag.toLowerCase().includes(q));

      return matchCat && matchSubcat && matchSearch;
    }).sort((a, b) => {
      if (sortBy === "featured") {
        if (a.isHero) return -1;
        if (b.isHero) return 1;
        if (a.isFeatured && !b.isFeatured) return -1;
        if (!a.isFeatured && b.isFeatured) return 1;
        return 0;
      }
      if (sortBy === "az") {
        return a.title.localeCompare(b.title);
      }
      if (sortBy === "category") {
        return a.materialCategory.localeCompare(b.materialCategory);
      }
      return 0;
    });
  }, [selectedCategory, selectedSubcategory, searchQuery, sortBy]);

  const handleResetFilters = () => {
    onSelectCategory("all");
    setSelectedSubcategory("All");
    setSearchQuery("");
  };

  return (
    <section id="catalog" className="py-20 lg:py-24 bg-[#FDFBF7] border-b border-[#E5E9EB]">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#063F52]/5 text-[#063F52] border border-[#063F52]/15 text-[10px] tracking-[0.3em] uppercase font-bold mb-4">
            <Sparkles className="w-3 h-3 text-[#D4AF37]" />
            <span>Haute Joaillerie Archives</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#063F52] font-normal uppercase tracking-[0.06em] mb-4">
            Explore By Material
          </h2>
          
          <div className="w-20 h-0.5 bg-[#D4AF37] rounded-full mx-auto mb-4" />
          
          <p className="font-sans text-xs sm:text-sm text-[#5A5A62] leading-relaxed">
            Select a jewelry universe below to immerse yourself in certified solitaires, rich hallmarked gold, platinum silhouettes, bridal gemstones, or ancestral polki heirlooms.
          </p>
        </div>

        {/* ─── 1. VISUAL EDITORIAL CATEGORY CARDS ─── */}
        <div className="flex sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-5 mb-10 sm:mb-14 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0 py-1">
          {CATEGORY_SHOWCASE.map((item) => {
            const isSelected = selectedCategory === item.category;
            return (
              <button
                key={item.category}
                onClick={() => {
                  if (isSelected) {
                    onSelectCategory("all");
                  } else {
                    onSelectCategory(item.category);
                  }
                }}
                className={`group relative rounded-2xl overflow-hidden aspect-[4/5] text-left transition-all duration-500 cursor-pointer shadow-sm hover:shadow-xl shrink-0 w-[170px] sm:w-auto snap-start ${
                  isSelected
                    ? "ring-2 ring-[#D4AF37] ring-offset-2 scale-[1.02] shadow-md"
                    : "hover:-translate-y-1"
                }`}
              >
                {/* Background Image */}
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-108"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                />

                {/* Gradient Scrim */}
                <div
                  className={`absolute inset-0 transition-opacity duration-300 ${
                    isSelected
                      ? "bg-gradient-to-t from-[#063F52]/95 via-[#063F52]/60 to-transparent"
                      : "bg-gradient-to-t from-[#063F52]/90 via-[#063F52]/40 to-transparent group-hover:from-[#063F52]/95"
                  }`}
                />

                {/* Top Count Badge */}
                <div className="absolute top-3 right-3 z-10">
                  <span
                    className={`font-sans text-[10px] tracking-wider uppercase font-semibold px-2 py-0.5 rounded-full border transition-colors ${
                      isSelected
                        ? "bg-[#D4AF37] text-[#063F52] border-[#D4AF37]"
                        : "bg-black/30 backdrop-blur-md text-white/90 border-white/20 group-hover:border-[#D4AF37]"
                    }`}
                  >
                    {item.count} Pieces
                  </span>
                </div>

                {/* Bottom Content */}
                <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 z-10 flex flex-col justify-end">
                  <p className="font-sans text-[9px] tracking-[0.28em] uppercase text-[#E5C158] font-semibold mb-1">
                    {item.subtitle}
                  </p>
                  <h3 className="font-serif text-lg sm:text-xl text-white font-normal leading-tight group-hover:text-[#FDFBF7]">
                    {item.title}
                  </h3>
                  
                  <div
                    className={`mt-2 flex items-center gap-1 text-[10px] tracking-wider uppercase font-sans font-medium transition-colors ${
                      isSelected ? "text-[#E5C158]" : "text-white/70 group-hover:text-white"
                    }`}
                  >
                    <span>{isSelected ? "Active Universe" : "Explore Category"}</span>
                    <ChevronRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* ─── 2. HAUTE JOAILLERIE EDITORIAL TAB BAR (DIFFERENT TYPE) ─── */}
        <div className="border-b border-[#E5E9EB] mb-8 overflow-x-auto no-scrollbar">
          <div className="flex items-center justify-start sm:justify-center gap-6 sm:gap-10 min-w-max px-2">
            <button
              onClick={() => onSelectCategory("all")}
              className={`font-serif text-sm sm:text-base tracking-[0.16em] uppercase py-3.5 transition-all duration-300 relative cursor-pointer ${
                selectedCategory === "all"
                  ? "text-[#063F52] font-semibold"
                  : "text-[#8E8E98] hover:text-[#063F52]"
              }`}
            >
              <span>All Pieces ({PRODUCTS.length})</span>
              {selectedCategory === "all" && (
                <span className="absolute bottom-0 inset-x-0 h-0.5 bg-[#D4AF37] rounded-full" />
              )}
            </button>

            {CATEGORIES.map((cat: MaterialCategory) => {
              const count = PRODUCTS.filter((p) => p.materialCategory === cat).length;
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => onSelectCategory(cat)}
                  className={`font-serif text-sm sm:text-base tracking-[0.16em] uppercase py-3.5 transition-all duration-300 relative cursor-pointer ${
                    isActive
                      ? "text-[#063F52] font-semibold"
                      : "text-[#8E8E98] hover:text-[#063F52]"
                  }`}
                >
                  <span>{cat}</span>
                  <span className="ml-1.5 text-xs text-[#8E8E98] font-sans">({count})</span>
                  {isActive && (
                    <span className="absolute bottom-0 inset-x-0 h-0.5 bg-[#D4AF37] rounded-full" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* ─── Subcategory Filter & Search Bar Strip ─── */}
        <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-[#E5E9EB] shadow-xs mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Subcategory Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto no-scrollbar py-1">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#8E8E98] shrink-0 mr-2 flex items-center gap-1">
              <SlidersHorizontal className="w-3 h-3 text-[#D4AF37]" />
              Jewelry Form:
            </span>
            {SUBCATEGORIES.map((subcat) => {
              const isActive = selectedSubcategory === subcat;
              return (
                <button
                  key={subcat}
                  onClick={() => setSelectedSubcategory(subcat)}
                  className={`text-[11px] font-sans tracking-wider uppercase py-1.5 px-3 rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? "bg-[#063F52] text-[#E5C158] font-medium"
                      : "text-[#5A5A62] hover:bg-[#FDFBF7] hover:text-[#063F52]"
                  }`}
                >
                  {subcat}
                </button>
              );
            })}
          </div>

          {/* Search Input & Sort Dropdown */}
          <div className="flex items-center gap-3 w-full md:w-auto shrink-0">
            <div className="relative flex-1 md:w-56">
              <Search className="w-3.5 h-3.5 text-[#8E8E98] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search metal, stone, cut..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-2 text-xs font-sans bg-[#FDFBF7] border border-[#E5E9EB] rounded-lg outline-none focus:border-[#D4AF37] text-[#063F52] placeholder:text-[#8E8E98]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8E8E98] hover:text-[#063F52]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "featured" | "az" | "category")}
              className="py-2 px-3 text-xs font-sans bg-[#FDFBF7] border border-[#E5E9EB] rounded-lg outline-none text-[#063F52] cursor-pointer"
            >
              <option value="featured">Featured First</option>
              <option value="az">Title A-Z</option>
              <option value="category">By Category</option>
            </select>
          </div>

        </div>

        {/* ─── Active Filter Status ─── */}
        <div className="flex items-center justify-between text-xs text-[#5A5A62] font-sans mb-6 px-1">
          <p>
            Showing <strong className="text-[#063F52]">{filteredProducts.length}</strong> of {PRODUCTS.length} bespoke pieces
            {selectedCategory !== "all" && <span> in <span className="text-[#D4AF37] font-semibold">{selectedCategory}</span></span>}
            {selectedSubcategory !== "All" && <span> ({selectedSubcategory})</span>}
          </p>

          {(selectedCategory !== "all" || selectedSubcategory !== "All" || searchQuery) && (
            <button
              onClick={handleResetFilters}
              className="text-[#063F52] hover:text-[#D4AF37] font-medium flex items-center gap-1 cursor-pointer transition-colors"
            >
              <X className="w-3 h-3" />
              Reset All Filters
            </button>
          )}
        </div>

        {/* ─── Products Grid ─── */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={onViewDetails}
                onEnquire={onEnquire}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-[#E5E9EB] p-8 max-w-lg mx-auto">
            <Sparkles className="w-8 h-8 text-[#D4AF37] mx-auto mb-3" />
            <h3 className="font-serif text-xl text-[#063F52] mb-2">No Matching Jewels Found</h3>
            <p className="font-sans text-xs text-[#5A5A62] mb-6">
              We couldn&apos;t find any pieces matching your current filters. Clear the search or explore custom bespoke commissioning.
            </p>
            <button
              onClick={handleResetFilters}
              className="btn-atelier btn-atelier-teal py-2.5 px-6 text-xs"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Catalog Footer Notice */}
        <div className="mt-16 text-center border-t border-[#E5E9EB] pt-8">
          <p className="font-sans text-[11px] text-[#8E8E98] tracking-widest uppercase">
            All 23 Creations Handcrafted with Certified Conflict-Free Natural Diamonds, 18KT/14KT Gold &amp; Platinum · Nagpur Private Atelier
          </p>
        </div>

      </div>
    </section>
  );
}
