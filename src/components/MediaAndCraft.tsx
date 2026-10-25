"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, MessageCircle } from "lucide-react";

interface MediaAndCraftProps {
  onOpenBooking: (category?: string) => void;
  onExploreCuts: () => void;
}

export default function MediaAndCraft({
  onOpenBooking,
  onExploreCuts,
}: MediaAndCraftProps) {
  return (
    <section id="craft" className="py-20 lg:py-28 bg-[#063F52] text-white border-b border-[rgba(212,175,55,0.25)] relative overflow-hidden">
      
      {/* Background Lighting */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#0F6075]/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-screen-2xl mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-[#E5C158] border border-[#D4AF37]/40 text-[10px] tracking-[0.3em] uppercase font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#E5C158]" />
            <span>Artisan Karigari &amp; Gemology</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl text-white font-light uppercase tracking-wide mb-4">
            Crafting Timeless Elegance
          </h2>

          <div className="w-16 h-0.5 bg-[#D4AF37] rounded-full mx-auto mb-4" />

          <p className="font-sans text-xs sm:text-sm text-white/80 leading-relaxed">
            From rough crystallization to high jewelry mastery: our karigars spend dozens of hours hand-setting individual stones into 18KT gold trellis frames.
          </p>
        </div>

        {/* 2 Grand Feature Showcase Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mb-14">
          
          {/* Card 1: Heirloom Rejuvenation & Custom Bridal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group relative h-[440px] sm:h-[500px] overflow-hidden rounded-3xl border border-[#D4AF37]/30 bg-black flex flex-col justify-end p-8 sm:p-10 cursor-pointer shadow-xl"
            onClick={() => onOpenBooking("Heirloom Redesign & Bridal")}
          >
            {/* Background Image: Royal Ruby Choker */}
            <Image
              src="/images/products/bridal-gemstones/royal-ruby-choker.jpg"
              alt="Bespoke Bridal Choker Craftsmanship"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out brightness-75 contrast-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#063F52] via-[#063F52]/60 to-transparent" />

            <div className="relative z-10">
              <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#E5C158] font-bold block mb-1">
                Atelier Specialty
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal uppercase tracking-wide mb-2">
                Heirloom Redesign &amp; Bridal Sets
              </h3>
              <p className="font-sans text-xs text-white/80 leading-relaxed mb-5 max-w-md">
                Bring in ancestral gold or vintage diamonds. Sneha Parekh re-architects them into modern, breathtaking necklaces and bridal sets while preserving their sentimental soul.
              </p>
              <span className="btn-atelier btn-atelier-gold text-[10px] py-2 px-5 inline-flex items-center gap-1.5">
                <span>Commission Redesign</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </motion.div>

          {/* Card 2: Hearts & Arrows Optical Symmetry */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="group relative h-[440px] sm:h-[500px] overflow-hidden rounded-3xl border border-[#D4AF37]/30 bg-black flex flex-col justify-end p-8 sm:p-10 cursor-pointer shadow-xl"
            onClick={onExploreCuts}
          >
            {/* Background Image: Lookbook Suite */}
            <Image
              src="/images/products/diamond/lookbook-editorial.jpg"
              alt="Diamond Light Return & Symmetry"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out brightness-75 contrast-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#063F52] via-[#063F52]/60 to-transparent" />

            <div className="relative z-10">
              <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#E5C158] font-bold block mb-1">
                Scientific Light Return
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal uppercase tracking-wide mb-2">
                Certified Solitaire Consultancy
              </h3>
              <p className="font-sans text-xs text-white/80 leading-relaxed mb-5 max-w-md">
                Comparing natural vs. CVD lab-grown diamonds with GIA/IGI certificates, zero bow-tie proportions, and Hearts &amp; Arrows scope inspection.
              </p>
              <span className="btn-atelier btn-atelier-teal border-[#D4AF37] text-[10px] py-2 px-5 inline-flex items-center gap-1.5 text-white">
                <span>Explore Diamond Cuts</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#E5C158]" />
              </span>
            </div>
          </motion.div>

        </div>

        {/* Nationwide Exhibitions & Consultations Bar */}
        <div className="p-8 rounded-3xl bg-white/5 border border-[#D4AF37]/30 backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#E5C158] font-bold block mb-1">
              Nationwide Privé Consultations
            </span>
            <h4 className="font-serif text-xl sm:text-2xl text-white font-normal">
              Serving Clients Across India &amp; International Exhibitions
            </h4>
            <p className="font-sans text-xs text-white/70 mt-1">
              Private showings hosted regularly across Mumbai, Delhi, Bengaluru, Pune, and Nagpur Sarafa Bazar.
            </p>
          </div>

          <a
            href="https://wa.me/919823000000?text=Hello%20Sneha%20Parekh!%20I%20would%20like%20to%20know%20about%20your%20upcoming%20exhibitions%20and%20private%20showings"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-atelier btn-atelier-gold text-xs py-3 px-6 shrink-0 flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4 text-[#063F52]" />
            <span>Connect on WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
}
