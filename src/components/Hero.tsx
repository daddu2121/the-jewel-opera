"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Award, Sparkles, MapPin, Eye } from "lucide-react";
import { PRODUCTS, Product } from "@/data/products";

interface HeroProps {
  onOpenBooking: (category?: string) => void;
  onExploreCatalog: (cat?: string) => void;
  onViewProduct: (product: Product) => void;
}

export default function Hero({
  onOpenBooking,
  onExploreCatalog,
  onViewProduct,
}: HeroProps) {
  // Find the signature hero lookbook product
  const heroProduct = PRODUCTS.find((p) => p.isHero) || PRODUCTS[0];
  const rareSolitaire = PRODUCTS.find((p) => p.id === 'pink-heart-diamond-ring') || PRODUCTS[1];
  const emeraldChoker = PRODUCTS.find((p) => p.id === 'emerald-pendant-mannequin') || PRODUCTS[20];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FDFBF7] via-[#F4F1E8]/50 to-[#FDFBF7] border-b border-[#E5E9EB] pt-6 pb-16 lg:py-16">
      
      {/* Ambient Diamond Light Flare */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-radial from-[#D4AF37]/10 via-[#063F52]/5 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-screen-2xl mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        
        {/* Main Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Brand Story & Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col items-start text-left"
          >
            {/* Atelier Crest Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#063F52] text-[#E5C158] border border-[#D4AF37]/40 shadow-xs mb-5">
              <Sparkles className="w-3.5 h-3.5" />
              <span className="font-sans text-[10px] tracking-[0.25em] uppercase font-semibold">
                Haute Joaillerie Atelier · Nagpur
              </span>
            </div>

            {/* Main Title */}
            <h1 className="font-serif text-2xl sm:text-4xl lg:text-[54px] text-[#063F52] font-normal leading-[1.15] sm:leading-[1.1] uppercase tracking-[0.04em] mb-4">
              Where Rare Gems <br />
              <span className="italic font-light text-[#0F6075]">Become Modern</span> <br />
              Heirlooms.
            </h1>

            {/* Official Tagline */}
            <div className="p-4 rounded-xl bg-white/80 border border-[#D4AF37]/30 shadow-xs mb-6 max-w-lg">
              <p className="font-serif italic text-base sm:text-lg text-[#063F52] leading-snug">
                &ldquo;Every jewel has a story to tell. Adorn the Jewel Opera jewel &amp; tell your story to the world.&rdquo;
              </p>
              <span className="block mt-1 font-sans text-[10px] tracking-[0.2em] uppercase text-[#D4AF37] font-semibold">
                — Sneha Parekh, Graduate Diamond Expert, GIA
              </span>
            </div>

            <p className="font-sans text-xs sm:text-[13px] text-[#5A5A62] leading-relaxed mb-8 max-w-lg">
              A 4th-generation entrepreneur carrying forward the legacy originally founded by <strong>Darshana Parekh</strong>. Certified natural &amp; lab-grown solitaires, handcrafted bridal parures, polki masterpieces, and custom heirloom redesigns.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-8 w-full sm:w-auto">
              <button
                onClick={() => onExploreCatalog("all")}
                className="btn-atelier btn-atelier-teal py-3 px-7 text-xs flex-1 sm:flex-initial"
              >
                <span>Explore Catalog (23)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => onOpenBooking("Engagement Solitaire")}
                className="btn-atelier btn-atelier-gold py-3 px-6 text-xs flex-1 sm:flex-initial"
              >
                <span>Book Private Viewing</span>
              </button>
            </div>

            {/* Micro Highlights Pill */}
            <div className="flex items-center gap-4 text-xs font-sans text-[#8E8E98] tracking-wider uppercase">
              <span className="flex items-center gap-1.5 text-[#063F52] font-medium">
                <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                Nagpur Studio
              </span>
              <span>·</span>
              <span>Nationwide Private Showing</span>
              <span>·</span>
              <span>GIA / IGI Verified</span>
            </div>
          </motion.div>

          {/* Center/Right Column: Hero Editorial Lookbook Spotlight */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="lg:col-span-7 relative"
          >
            {/* Signature Showcase Card */}
            <div className="relative rounded-3xl overflow-hidden border border-[#D4AF37]/40 shadow-xl bg-[#063F52] group">
              
              {/* Grand Hero Photo */}
              <div className="relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden">
                <Image
                  src={heroProduct.image}
                  alt={heroProduct.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 800px"
                  className="object-cover object-center group-hover:scale-104 transition-transform duration-700 ease-out"
                />
                
                {/* Gradient Shadow at Bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#063F52] via-[#063F52]/40 to-transparent" />

                {/* Top Badge */}
                <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
                  <span className="px-3.5 py-1.5 rounded-full bg-[#063F52]/90 backdrop-blur-md text-[#E5C158] border border-[#D4AF37]/50 font-sans text-[10px] tracking-[0.25em] uppercase font-bold shadow-md">
                    ★ Signature Lookbook Suite
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#063F52] font-sans text-[10px] tracking-widest uppercase font-semibold">
                    {heroProduct.certification}
                  </span>
                </div>

                {/* Inspect Button on Photo */}
                <button
                  onClick={() => onViewProduct(heroProduct)}
                  className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-white/90 hover:bg-[#D4AF37] hover:text-white text-[#063F52] shadow-md transition-colors cursor-pointer"
                  title="Inspect Suite Dossier"
                >
                  <Eye className="w-4 h-4" />
                </button>
              </div>

              {/* Card Bottom Details on Deep Teal Canvas */}
              <div className="p-6 sm:p-8 text-white flex flex-col justify-between">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div>
                    <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#E5C158] font-semibold block mb-1">
                      {heroProduct.materialCategory} · {heroProduct.subcategory}
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl text-white font-normal tracking-wide">
                      {heroProduct.title}
                    </h2>
                  </div>

                  <div className="text-left sm:text-right shrink-0">
                    <span className="font-sans text-xs uppercase tracking-widest text-[#E5C158] font-bold block">
                      {heroProduct.priceDisplay}
                    </span>
                    <span className="font-sans text-[10px] text-white/70 tracking-wider">
                      {heroProduct.metal}
                    </span>
                  </div>
                </div>

                <p className="font-sans text-xs text-white/80 leading-relaxed mb-6">
                  {heroProduct.description}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/10 text-xs">
                  <div>
                    <span className="text-[9px] uppercase tracking-widest text-white/50 block">Metal</span>
                    <span className="font-medium text-white">{heroProduct.metal}</span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase tracking-widest text-white/50 block">Center Stone</span>
                    <span className="font-medium text-white truncate block">{heroProduct.stone}</span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase tracking-widest text-white/50 block">Grading</span>
                    <span className="font-medium text-[#E5C158]">{heroProduct.certification}</span>
                  </div>
                  <div className="flex justify-end items-center">
                    <button
                      onClick={() => onViewProduct(heroProduct)}
                      className="btn-atelier btn-atelier-gold text-[10px] py-2 px-4 w-full sm:w-auto"
                    >
                      <span>View Dossier</span>
                    </button>
                  </div>
                </div>

              </div>
            </div>

            {/* Inset Teaser Mini Cards Below */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              {/* Teaser 1: Rare Pink Heart Ring */}
              <div
                onClick={() => onViewProduct(rareSolitaire)}
                className="p-3.5 bg-white rounded-2xl border border-[#E5E9EB] hover:border-[#D4AF37] transition-all cursor-pointer flex items-center gap-3 shadow-xs hover:shadow-md"
              >
                <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-[#FDFBF7] shrink-0 border border-[#E5E9EB]">
                  <Image
                    src={rareSolitaire.image}
                    alt={rareSolitaire.title}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-[9px] font-sans font-bold tracking-[0.2em] uppercase text-[#D4AF37] block">
                    {rareProductTag(rareSolitaire.tag)}
                  </span>
                  <p className="font-serif text-sm text-[#063F52] truncate font-medium">
                    {rareSolitaire.title}
                  </p>
                  <p className="text-[10px] font-sans text-[#8E8E98] truncate">
                    {rareSolitaire.metal} · {rareSolitaire.certification}
                  </p>
                </div>
              </div>

              {/* Teaser 2: Emerald Pendant Mannequin */}
              <div
                onClick={() => onViewProduct(emeraldChoker)}
                className="p-3.5 bg-white rounded-2xl border border-[#E5E9EB] hover:border-[#D4AF37] transition-all cursor-pointer flex items-center gap-3 shadow-xs hover:shadow-md"
              >
                <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-[#FDFBF7] shrink-0 border border-[#E5E9EB]">
                  <Image
                    src={emeraldChoker.image}
                    alt={emeraldChoker.title}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-[9px] font-sans font-bold tracking-[0.2em] uppercase text-[#D4AF37] block">
                    High Jewelry Choker
                  </span>
                  <p className="font-serif text-sm text-[#063F52] truncate font-medium">
                    {emeraldChoker.title}
                  </p>
                  <p className="text-[10px] font-sans text-[#8E8E98] truncate">
                    {emeraldChoker.metal} · Zambian Emerald
                  </p>
                </div>
              </div>
            </div>

          </motion.div>

        </div>

        {/* ─── 4 Pillars of The Jewel Opera Trust ─── */}
        <div className="mt-10 sm:mt-14 pt-6 sm:pt-8 border-t border-[#E5E9EB] grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-6 text-center">
          <div className="flex flex-col items-center p-2.5 sm:p-3 rounded-xl bg-white/60 border border-[#E5E9EB]/60">
            <Award className="w-4 h-4 sm:w-5 sm:h-5 text-[#D4AF37] mb-1" />
            <span className="font-sans text-[9.5px] sm:text-[11px] font-bold tracking-wider sm:tracking-[0.2em] uppercase text-[#063F52] leading-tight">
              GIA Graduate Diamond Expert
            </span>
            <span className="font-sans text-[9px] sm:text-[10px] text-[#5A5A62] mt-0.5">
              Curated by Sneha Parekh
            </span>
          </div>

          <div className="flex flex-col items-center p-3 rounded-xl bg-white/60 border border-[#E5E9EB]/60">
            <ShieldCheck className="w-5 h-5 text-[#D4AF37] mb-1.5" />
            <span className="font-sans text-[11px] font-bold tracking-[0.2em] uppercase text-[#063F52]">
              100% BIS Hallmarked &amp; Certified
            </span>
            <span className="font-sans text-[10px] text-[#5A5A62] mt-0.5">
              18KT/14KT Gold &amp; Platinum
            </span>
          </div>

          <div className="flex flex-col items-center p-3 rounded-xl bg-white/60 border border-[#E5E9EB]/60">
            <Sparkles className="w-5 h-5 text-[#D4AF37] mb-1.5" />
            <span className="font-sans text-[11px] font-bold tracking-[0.2em] uppercase text-[#063F52]">
              4th-Generation Heritage
            </span>
            <span className="font-sans text-[10px] text-[#5A5A62] mt-0.5">
              Founded by Darshana Parekh
            </span>
          </div>

          <div className="flex flex-col items-center p-3 rounded-xl bg-white/60 border border-[#E5E9EB]/60">
            <Award className="w-5 h-5 text-[#D4AF37] mb-1.5" />
            <span className="font-sans text-[11px] font-bold tracking-[0.2em] uppercase text-[#063F52]">
              Heirloom Redesign &amp; Bespoke
            </span>
            <span className="font-sans text-[10px] text-[#5A5A62] mt-0.5">
              Custom Crafting &amp; Renewal
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}

function rareProductTag(tag?: string) {
  return tag || "Collector Grade";
}
