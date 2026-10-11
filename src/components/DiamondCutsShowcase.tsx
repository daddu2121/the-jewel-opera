"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { WHITE_SERIES_CUTS, DiamondCut } from "@/lib/data";

interface DiamondCutsShowcaseProps {
  onSelectCutForInquiry: (cutName: string) => void;
}

export default function DiamondCutsShowcase({
  onSelectCutForInquiry,
}: DiamondCutsShowcaseProps) {
  const [activeCut, setActiveCut] = useState<DiamondCut>(WHITE_SERIES_CUTS[2]); // Default Decagon 10H&A

  return (
    <section id="cuts" className="py-20 lg:py-28 bg-transparent border-b border-[#EAE8E3]">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
        
        {/* Section Header (Inspired by Screenshot 1) */}
        <div className="mb-14">
          <p className="font-serif italic text-xl sm:text-2xl text-[#8E8E98] tracking-wide mb-1">
            DISCOVER OUR
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#111111] font-light tracking-[0.06em] uppercase mb-4 leading-tight">
            WHITE SERIES™ <br />
            COLLECTION
          </h2>
          <div className="flex items-center gap-2 text-xs font-sans text-[#5A5A62] tracking-[0.2em] uppercase">
            <span className="w-6 h-px bg-[#111111]" />
            <span>Patented & Super-Ideal Diamond Geometries</span>
          </div>
        </div>

        {/* Cuts Showcase Strip (Horizontal Gallery matching Screenshot 1) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6 mb-12">
          {WHITE_SERIES_CUTS.map((cut) => {
            const isSelected = activeCut.id === cut.id;
            return (
              <button
                key={cut.id}
                onClick={() => setActiveCut(cut)}
                className={`group text-left p-6 transition-all duration-300 cursor-pointer flex flex-col items-center bg-white/90 backdrop-blur-xs border rounded-2xl shadow-xs hover:shadow-md ${
                  isSelected
                    ? "border-[#111111] shadow-[0_8px_24px_rgba(0,0,0,0.08)] ring-1 ring-[#111111]"
                    : "border-[#EAE8E3] hover:border-[#C2A676]/60"
                }`}
              >
                {/* Diamond Cut Image */}
                <div className="relative w-28 h-28 sm:w-36 sm:h-36 mb-5 flex items-center justify-center bg-[#FAFAF8] rounded-xl p-2">
                  <Image
                    src={cut.image}
                    alt={cut.name}
                    fill
                    sizes="(max-width: 640px) 120px, 150px"
                    className={`object-contain transition-transform duration-500 ${
                      isSelected ? "scale-105" : "group-hover:scale-102"
                    }`}
                  />
                </div>

                {/* Cut Title */}
                <h3 className="font-sans text-xs sm:text-[13px] font-semibold tracking-[0.2em] uppercase text-[#111111] text-center mb-1">
                  {cut.name}
                </h3>
                <p className="font-sans text-[10px] text-[#8E8E98] tracking-wider text-center">
                  {cut.facets} Facets
                </p>

                {isSelected && (
                  <div className="w-8 h-[2px] bg-[#C2A676] rounded-full mt-3" />
                )}
              </button>
            );
          })}
        </div>

        {/* Deep Optical Details Inspector for Selected Cut */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCut.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4 }}
            className="bg-white/95 backdrop-blur-md border border-[#EAE8E3] rounded-3xl p-8 lg:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.05)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Left Column: Visual Zoom */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 bg-[#FAFAF8] rounded-2xl border border-[#EAE8E3]">
                <div className="relative w-56 h-56 sm:w-64 sm:h-64 mb-4">
                  <Image
                    src={activeCut.image}
                    alt={activeCut.name}
                    fill
                    sizes="(max-width: 640px) 230px, 260px"
                    className="object-contain"
                  />
                </div>
                <div className="flex items-center gap-2 text-xs font-sans text-[#5A5A62] tracking-widest uppercase">
                  <Sparkles className="w-3.5 h-3.5 text-[#C2A676]" />
                  <span>Optical Light Performance Analysis</span>
                </div>
              </div>

              {/* Right Column: Mathematical Specifications & Engineering */}
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-sans text-[10px] font-semibold tracking-[0.3em] uppercase text-[#C2A676] bg-[#C2A676]/15 px-3 py-1 rounded-full">
                    White Series™ Patent
                  </span>
                  <span className="font-sans text-[11px] text-[#8E8E98] tracking-widest uppercase">
                    {activeCut.facets} Mathematically Aligned Facets
                  </span>
                </div>

                <h4 className="font-serif text-3xl sm:text-4xl text-[#111111] uppercase tracking-[0.08em] mb-2 font-light">
                  {activeCut.name}
                </h4>
                <p className="font-sans text-xs text-[#5A5A62] tracking-wider uppercase mb-6">
                  {activeCut.subtitle}
                </p>

                <p className="font-sans text-sm text-[#5A5A62] leading-relaxed mb-8">
                  {activeCut.description}
                </p>

                {/* 4 Optical Metrics Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6 border-y border-[#EAE8E3] mb-8">
                  <div>
                    <span className="block font-sans text-[9px] uppercase tracking-[0.2em] text-[#8E8E98] mb-1">
                      Light Return
                    </span>
                    <span className="font-serif text-xl sm:text-2xl text-[#111111]">
                      {activeCut.lightReturn}
                    </span>
                  </div>
                  <div>
                    <span className="block font-sans text-[9px] uppercase tracking-[0.2em] text-[#8E8E98] mb-1">
                      Fire Dispersion
                    </span>
                    <span className="font-serif text-base sm:text-lg text-[#111111] leading-tight">
                      {activeCut.fireScore}
                    </span>
                  </div>
                  <div>
                    <span className="block font-sans text-[9px] uppercase tracking-[0.2em] text-[#8E8E98] mb-1">
                      Scintillation
                    </span>
                    <span className="font-serif text-base sm:text-lg text-[#111111] leading-tight">
                      {activeCut.scintillation}
                    </span>
                  </div>
                  <div>
                    <span className="block font-sans text-[9px] uppercase tracking-[0.2em] text-[#8E8E98] mb-1">
                      Optical Symmetry
                    </span>
                    <span className="font-serif text-base sm:text-lg text-[#111111] leading-tight">
                      Hearts & Arrows
                    </span>
                  </div>
                </div>

                {/* Ideal Setting & Action Button */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div className="max-w-md">
                    <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#111111] block mb-1">
                      Recommended Setting:
                    </span>
                    <p className="font-sans text-xs text-[#5A5A62]">
                      {activeCut.idealFor}
                    </p>
                  </div>

                  <button
                    onClick={() => onSelectCutForInquiry(activeCut.name)}
                    className="btn-editorial btn-editorial-dark cursor-pointer shrink-0"
                  >
                    <span>Request Setting In This Cut</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>

            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
