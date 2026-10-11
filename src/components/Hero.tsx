"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Award, Sparkles } from "lucide-react";

interface HeroProps {
  onOpenBooking: () => void;
  onExploreCuts: () => void;
  onExplorePortfolio: () => void;
}

export default function Hero({
  onOpenBooking,
  onExploreCuts,
  onExplorePortfolio,
}: HeroProps) {
  return (
    <section className="relative bg-transparent border-b border-[#EAE8E3] overflow-hidden pt-8 pb-16 lg:py-20">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
        
        {/* Split Editorial Grid Inspired by JannPaul Master Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center min-h-[580px]">
          
          {/* Left Column: Engagement Ring Portal */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-3 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1"
          >
            <span className="font-sans text-[11px] font-semibold tracking-[0.3em] uppercase text-[#8E8E98] mb-3">
              THE JEWEL OPERA
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl text-[#111111] font-light tracking-[0.1em] uppercase mb-5 leading-tight">
              Engagement <br className="hidden sm:inline" />
              Rings
            </h1>

            {/* Hairline Divider */}
            <div className="w-20 h-[1.5px] bg-[#111111] rounded-full mb-6" />

            <button
              onClick={onOpenBooking}
              className="group font-sans text-xs tracking-[0.25em] uppercase text-[#111111] font-medium flex items-center gap-2 hover:text-[#C2A676] transition-colors mb-8 cursor-pointer"
            >
              <span>Begin Bespoke</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Inset Thumbnail Piece */}
            <div
              onClick={onExplorePortfolio}
              className="group cursor-pointer p-4 bg-white/90 backdrop-blur-xs border border-[#EAE8E3] hover:border-[#C2A676] rounded-2xl shadow-xs hover:shadow-md transition-all duration-300 w-full max-w-[240px] text-left"
            >
              <div className="relative h-28 w-full mb-2.5 overflow-hidden bg-[#FAFAF8] rounded-xl">
                <Image
                  src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500&q=80"
                  alt="Engagement Ring"
                  fill
                  sizes="240px"
                  className="object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <p className="font-sans text-[10px] tracking-[0.15em] uppercase text-[#8E8E98]">
                Bespoke Solitaire
              </p>
              <p className="font-serif text-sm text-[#111111] truncate">
                Decagon 10H&A Solitaire
              </p>
            </div>
          </motion.div>

          {/* Center Column: Grand Diamond Solitaire Macro Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="lg:col-span-6 relative flex flex-col items-center justify-center order-1 lg:order-2"
          >
            {/* Ambient Radial White Glow */}
            <div className="absolute inset-0 bg-radial from-[#F5F4F0] to-transparent opacity-80 pointer-events-none rounded-full blur-2xl" />

            {/* High-Impact Main Solitaire Image */}
            <div className="relative w-full max-w-[540px] aspect-[4/3] sm:aspect-[16/11] flex items-center justify-center">
              <Image
                src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1000&q=90"
                alt="Decagon 10H&A Super Ideal Solitaire Ring by Sneha Parekh"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 540px"
                className="object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.08)]"
              />
            </div>

            {/* Refined Center Pill Tag */}
            <div className="mt-4 flex items-center gap-3 px-6 py-2.5 bg-white/95 backdrop-blur-md border border-[#EAE8E3] rounded-full shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#C2A676]" />
              <span className="font-sans text-[10px] sm:text-[11px] tracking-[0.25em] uppercase text-[#2C2C30] font-medium">
                100-Facet Decagon 10H&A · Super Ideal Diamond
              </span>
            </div>
          </motion.div>

          {/* Right Column: Wedding Band & High Jewelry Archive Portal */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-3 flex flex-col items-center lg:items-end text-center lg:text-right order-3"
          >
            <span className="font-sans text-[11px] font-semibold tracking-[0.3em] uppercase text-[#8E8E98] mb-3">
              HAUTE ATELIER
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#111111] font-light tracking-[0.1em] uppercase mb-5 leading-tight">
              Wedding <br className="hidden sm:inline" />
              Bands
            </h2>

            {/* Hairline Divider */}
            <div className="w-20 h-[1.5px] bg-[#111111] rounded-full mb-6" />

            <button
              onClick={onExplorePortfolio}
              className="group font-sans text-xs tracking-[0.25em] uppercase text-[#111111] font-medium flex items-center gap-2 hover:text-[#C2A676] transition-colors mb-8 cursor-pointer"
            >
              <span>Browse Our Selection</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Inset Thumbnail Piece */}
            <div
              onClick={onExploreCuts}
              className="group cursor-pointer p-4 bg-white/90 backdrop-blur-xs border border-[#EAE8E3] hover:border-[#C2A676] rounded-2xl shadow-xs hover:shadow-md transition-all duration-300 w-full max-w-[240px] text-right"
            >
              <div className="relative h-28 w-full mb-2.5 overflow-hidden bg-[#FAFAF8] rounded-xl">
                <Image
                  src="https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=500&q=80"
                  alt="Wedding Band"
                  fill
                  sizes="240px"
                  className="object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <p className="font-sans text-[10px] tracking-[0.15em] uppercase text-[#8E8E98]">
                Patented Cuts
              </p>
              <p className="font-serif text-sm text-[#111111] truncate">
                White Series™ Collection
              </p>
            </div>
          </motion.div>

        </div>

        {/* Bottom Editorial Pillars */}
        <div className="mt-16 pt-8 border-t border-[#EAE8E3] grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="flex flex-col items-center">
            <ShieldCheck className="w-4 h-4 text-[#C2A676] mb-1.5" />
            <span className="font-sans text-[10px] font-semibold tracking-[0.25em] uppercase text-[#111111]">
              100% BIS Hallmarked
            </span>
            <span className="font-sans text-[10px] text-[#8E8E98] tracking-wider mt-0.5">
              Govt. Verified 750 / 950 Pure
            </span>
          </div>
          <div className="flex flex-col items-center">
            <Award className="w-4 h-4 text-[#C2A676] mb-1.5" />
            <span className="font-sans text-[10px] font-semibold tracking-[0.25em] uppercase text-[#111111]">
              GIA & IGI Certified
            </span>
            <span className="font-sans text-[10px] text-[#8E8E98] tracking-wider mt-0.5">
              Natural Untreated Diamonds
            </span>
          </div>
          <div className="flex flex-col items-center">
            <Sparkles className="w-4 h-4 text-[#C2A676] mb-1.5" />
            <span className="font-sans text-[10px] font-semibold tracking-[0.25em] uppercase text-[#111111]">
              White Series™ Cuts
            </span>
            <span className="font-sans text-[10px] text-[#8E8E98] tracking-wider mt-0.5">
              Super Ideal Optical Symmetry
            </span>
          </div>
          <div className="flex flex-col items-center">
            <Award className="w-4 h-4 text-[#C2A676] mb-1.5" />
            <span className="font-sans text-[10px] font-semibold tracking-[0.25em] uppercase text-[#111111]">
              Private Atelier
            </span>
            <span className="font-sans text-[10px] text-[#8E8E98] tracking-wider mt-0.5">
              Nagpur Studio by Appointment
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
