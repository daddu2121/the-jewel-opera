"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Award, ArrowRight } from "lucide-react";

interface DiamondCutInfo {
  id: string;
  name: string;
  subtitle: string;
  facets: number;
  symmetry: string;
  lightReturn: string;
  fireScore: string;
  scintillation: string;
  description: string;
  idealFor: string;
  image: string;
}

const DIAMOND_CUTS: DiamondCutInfo[] = [
  {
    id: "decagon-10ha",
    name: "DECAGON 10H&A",
    subtitle: "100-Facet Hearts & Arrows Masterpiece",
    facets: 100,
    symmetry: "Decagonal 10 Hearts & Arrows",
    lightReturn: "99.8%",
    fireScore: "Kaleidoscopic Fire Dispersion",
    scintillation: "Highest Scintillation Rating",
    description:
      "Featuring 100 hand-polished facets. Under specialized gemological scope, it produces 10 geometrically perfect hearts and 10 arrows. Possesses the absolute pinnacle of brilliance and scintillation in modern diamond cutting.",
    idealFor: "Connoisseurs seeking an unmatched, rare collector solitaire engagement ring.",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=85",
  },
  {
    id: "octagon-nova",
    name: "OCTAGON NOVA",
    subtitle: "8-Sided Brilliant Super Ideal",
    facets: 88,
    symmetry: "Octagonal Hearts & Arrows",
    lightReturn: "99.4%",
    fireScore: "Superior Rainbow Dispersion",
    scintillation: "High-Frequency Sparkle",
    description:
      "Engineered with 88 mathematically calculated facets. The 8-sided geometry eliminates light leakage while creating intense edge-to-edge fire and rainbow dispersion.",
    idealFor: "Solitaire engagement rings seeking unmatched brilliance and architectural silhouette.",
    image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800&q=85",
  },
  {
    id: "oval-nova",
    name: "OVAL NOVA",
    subtitle: "Zero Bow-Tie Elongated Brilliant",
    facets: 82,
    symmetry: "Modified Oval Hearts & Arrows",
    lightReturn: "98.9%",
    fireScore: "Maximum Elongated Fire",
    scintillation: "Zero Shadow Center",
    description:
      "Traditional ovals suffer from the dreaded dark 'bow-tie' effect. The Oval Nova features patented facet alignment ensuring seamless light return across the entire stone.",
    idealFor: "Clients desiring the finger-elongating elegance of an oval with complete optical purity.",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=85",
  },
  {
    id: "grand-emerald",
    name: "ARCHITECTURAL EMERALD",
    subtitle: "Hall of Mirrors Step-Cut Precision",
    facets: 58,
    symmetry: "VVS Optical Parallel Lines",
    lightReturn: "98.2%",
    fireScore: "Pure White Flashes",
    scintillation: "Geometric Chandelier Mirrors",
    description:
      "Showcasing pristine parallel step cuts that create a hypnotic 'hall of mirrors' effect. Demands top-tier clarity and flawless rectangular proportions.",
    idealFor: "Art Deco statement rings and heirloom cocktail bands.",
    image: "/images/products/diamond/grand-emerald-cut-ring.jpg",
  },
  {
    id: "polki-uncut",
    name: "UNCUT POLKI SOLITAIRE",
    subtitle: "Ancestral Mughal Heritage Rose-Cut",
    facets: 32,
    symmetry: "Organic Natural Faceting",
    lightReturn: "Soft Candlelight Luster",
    fireScore: "Vintage Muted Dispersion",
    scintillation: "Organic Foil-Backed Glow",
    description:
      "Natural uncut diamonds with raw organic character set in traditional silver-foil 18KT gold collets. Preserving the royal heritage of Indian maharajas and ancestral families.",
    idealFor: "Bridal mangalsutras, royal parures, and heirloom rejuvenation.",
    image: "/images/products/polki-heirloom/polki-pearl-pendant.jpg",
  },
];

interface DiamondCutsShowcaseProps {
  onSelectCutForInquiry: (cutName: string) => void;
}

export default function DiamondCutsShowcase({
  onSelectCutForInquiry,
}: DiamondCutsShowcaseProps) {
  const [activeCut, setActiveCut] = useState<DiamondCutInfo>(DIAMOND_CUTS[0]);

  return (
    <section id="cuts" className="py-20 lg:py-28 bg-[#063F52] text-white border-b border-[rgba(212,175,55,0.25)] relative overflow-hidden">
      
      {/* Background Radial Light Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-radial from-[#0F6075]/40 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-screen-2xl mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-[#E5C158] border border-[#D4AF37]/40 text-[10px] tracking-[0.3em] uppercase font-bold mb-3">
            <Award className="w-3.5 h-3.5 text-[#E5C158]" />
            <span>GIA Graduate Diamond Expertise</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-light uppercase tracking-[0.05em] mb-4">
            Master Cut Geometries
          </h2>

          <div className="w-20 h-0.5 bg-[#D4AF37] rounded-full mx-auto mb-5" />

          <p className="font-sans text-xs sm:text-sm text-white/80 leading-relaxed">
            As a <strong>Graduate Diamond Expert from GIA</strong>, Sneha Parekh curates diamonds not just by weight, but through exact light performance, optical symmetry, and hearts &amp; arrows scintillation.
          </p>
        </div>

        {/* Horizontal Cut Selection Pills */}
        <div className="flex sm:grid sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-8 sm:mb-12 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0 py-1">
          {DIAMOND_CUTS.map((cut) => {
            const isSelected = activeCut.id === cut.id;
            return (
              <button
                key={cut.id}
                onClick={() => setActiveCut(cut)}
                className={`p-4 rounded-2xl border text-left transition-all duration-300 cursor-pointer flex flex-col justify-between shrink-0 w-[160px] sm:w-auto snap-start ${
                  isSelected
                    ? "bg-[#0F6075] border-[#E5C158] shadow-lg ring-1 ring-[#D4AF37]"
                    : "bg-white/5 border-white/15 hover:border-[#D4AF37]/60 hover:bg-white/10"
                }`}
              >
                <div>
                  <span className="font-sans text-[9px] tracking-[0.2em] uppercase text-[#E5C158] font-semibold block mb-1">
                    {cut.facets} Facets
                  </span>
                  <h3 className="font-sans text-xs font-bold tracking-wider text-white uppercase truncate">
                    {cut.name}
                  </h3>
                  <p className="font-sans text-[10.5px] text-white/70 line-clamp-1 mt-0.5">
                    {cut.subtitle}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between text-[10px] text-[#E5C158]">
                  <span>Light: {cut.lightReturn}</span>
                  {isSelected && <Sparkles className="w-3 h-3 text-[#E5C158]" />}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Cut Deep Inspector Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCut.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4 }}
            className="bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-10 lg:p-12 text-[#111111] shadow-2xl border border-[#D4AF37]/50"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Left Column: Visual Showcase */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 bg-[#FDFBF7] rounded-2xl border border-[#E5E9EB]">
                <div className="relative w-56 h-56 sm:w-64 sm:h-64 mb-4">
                  <Image
                    src={activeCut.image}
                    alt={activeCut.name}
                    fill
                    sizes="(max-width: 640px) 230px, 260px"
                    className="object-cover rounded-xl"
                  />
                </div>

                <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#063F52] text-[#E5C158] text-[10px] font-bold tracking-widest uppercase">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Optical Light Return: {activeCut.lightReturn}</span>
                </div>
              </div>

              {/* Right Column: Gemological Breakdown */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-[10px] tracking-[0.25em] uppercase font-bold text-[#D4AF37] mb-1">
                    <span>GIA Cut Profile</span>
                    <span>·</span>
                    <span>{activeCut.facets} Mathematically Aligned Facets</span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-4xl text-[#063F52] font-normal uppercase tracking-wide mb-2">
                    {activeCut.name}
                  </h3>
                  
                  <p className="font-sans text-xs text-[#0F6075] font-semibold tracking-wider uppercase mb-4">
                    {activeCut.subtitle}
                  </p>

                  <p className="font-sans text-xs sm:text-sm text-[#5A5A62] leading-relaxed mb-6">
                    {activeCut.description}
                  </p>

                  {/* 4 Technical Indicators */}
                  <div className="grid grid-cols-2 gap-3 mb-6 bg-[#FDFBF7] p-4 rounded-xl border border-[#E5E9EB]">
                    <div>
                      <span className="text-[9.5px] uppercase tracking-wider text-[#8E8E98] block">Optical Symmetry</span>
                      <span className="text-xs font-semibold text-[#063F52]">{activeCut.symmetry}</span>
                    </div>
                    <div>
                      <span className="text-[9.5px] uppercase tracking-wider text-[#8E8E98] block">Fire Score</span>
                      <span className="text-xs font-semibold text-[#063F52]">{activeCut.fireScore}</span>
                    </div>
                    <div>
                      <span className="text-[9.5px] uppercase tracking-wider text-[#8E8E98] block">Scintillation</span>
                      <span className="text-xs font-semibold text-[#063F52]">{activeCut.scintillation}</span>
                    </div>
                    <div>
                      <span className="text-[9.5px] uppercase tracking-wider text-[#8E8E98] block">Ideal Application</span>
                      <span className="text-xs font-semibold text-[#063F52] truncate block">{activeCut.idealFor}</span>
                    </div>
                  </div>

                </div>

                <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-[#E5E9EB]">
                  <button
                    onClick={() => onSelectCutForInquiry(activeCut.name)}
                    className="btn-atelier btn-atelier-teal text-xs py-3 px-6"
                  >
                    <span>Enquire This Cut For Solitaire</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#E5C158]" />
                  </button>

                  <a
                    href="https://wa.me/919823000000?text=Hello%20Sneha%20Parekh!%20I%20would%20like%20to%20learn%20more%20about%20your%20GIA%20diamond%20consultancy%20for%20solitaires"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans text-xs tracking-wider uppercase text-[#063F52] hover:text-[#D4AF37] font-semibold flex items-center gap-1.5"
                  >
                    <span>Consult Sneha Parekh</span>
                  </a>
                </div>

              </div>

            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
