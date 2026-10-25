"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Award, ShieldCheck, Heart, Sparkles, MapPin, ArrowRight } from "lucide-react";

interface FounderHeritageProps {
  onOpenBooking: (category?: string) => void;
}

export default function FounderHeritage({ onOpenBooking }: FounderHeritageProps) {
  return (
    <section id="founder" className="py-20 lg:py-28 bg-[#FDFBF7] border-b border-[#E5E9EB] relative overflow-hidden">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-8 lg:px-12">
        
        {/* Main Grid: Founder Story & Portrait */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Founder Photo & Atelier Seal */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            <div className="relative w-full max-w-md aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl border-2 border-[#D4AF37]/50 bg-[#063F52]">
              <Image
                src="/images/brand/founder-sneha.jpg"
                alt="Sneha Parekh, Founder of The Jewel Opera & Graduate Diamond Expert GIA"
                fill
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover object-top"
              />

              {/* Gradient Vignette at Bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#063F52] via-transparent to-transparent opacity-90" />

              {/* Founder Credential Card Overlay */}
              <div className="absolute bottom-6 inset-x-6 p-5 rounded-2xl bg-white/95 backdrop-blur-md border border-[#E5E9EB] shadow-lg text-left">
                <span className="font-sans text-[10px] tracking-[0.25em] uppercase font-bold text-[#D4AF37] block mb-0.5">
                  Founder &amp; 4th-Gen Entrepreneur
                </span>
                <h3 className="font-serif text-xl sm:text-2xl text-[#063F52] font-normal leading-tight">
                  Sneha Parekh
                </h3>
                <p className="font-sans text-xs text-[#0F6075] font-semibold mt-0.5">
                  Graduate Diamond Expert, GIA
                </p>
                <div className="w-10 h-0.5 bg-[#D4AF37] my-2" />
                <p className="font-sans text-[11px] text-[#5A5A62] leading-snug">
                  Specializing in GIA/IGI certified natural and lab-grown diamond consultancy, bespoke bridal suites, and heirloom rejuvenation.
                </p>
              </div>
            </div>

            {/* City Crest */}
            <div className="flex items-center gap-2 mt-4 text-xs font-sans text-[#5A5A62] tracking-wider uppercase">
              <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Private Atelier: Nagpur, Maharashtra · Serving Pan-India</span>
            </div>
          </motion.div>

          {/* Right Column: The 4 Generations Legacy & Mission */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 flex flex-col justify-between text-left"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#063F52]/5 text-[#063F52] border border-[#063F52]/15 text-[10px] tracking-[0.3em] uppercase font-bold mb-4">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>The Story of The Jewel Opera</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-5xl text-[#063F52] font-normal uppercase tracking-wide leading-tight mb-4">
                Four Generations of <br />
                <span className="italic font-light text-[#0F6075]">Purity &amp; Passion</span> in Diamonds.
              </h2>

              <p className="font-serif italic text-lg sm:text-xl text-[#063F52] leading-snug mb-6 p-4 rounded-xl bg-white border border-[#D4AF37]/30">
                &ldquo;My burning desire is to help people discover their inner diamond—their unique passion and talents—and shape a life of purpose, joy, and meaningful connection, just as I craft each piece of jewelry.&rdquo;
              </p>

              <div className="space-y-4 font-sans text-xs sm:text-sm text-[#5A5A62] leading-relaxed mb-8">
                <p>
                  Originally founded by <strong>Darshana Parekh</strong>, The Jewel Opera has evolved across four entrepreneurial generations into a premier bespoke fine jewelry atelier. From our heritage headquarters in Nagpur, we serve discerning families and connoisseurs across India.
                </p>
                <p>
                  Under the stewardship of Sneha Parekh, rigorous gemological training from the <strong>Gemological Institute of America (GIA)</strong> guides every diamond acquisition. Whether choosing a rare natural solitaire, an ethical lab-grown diamond, or designing an uncut Polki bridal trousseau, clients receive completely transparent, conflict-free, and mathematically verified guidance.
                </p>
              </div>

              {/* 3 Core Atelier Specialties */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                <div className="p-4 rounded-2xl bg-white border border-[#E5E9EB] shadow-xs">
                  <Award className="w-5 h-5 text-[#D4AF37] mb-2" />
                  <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-[#063F52] mb-1">
                    GIA Diamond Consultancy
                  </h4>
                  <p className="font-sans text-[11px] text-[#5A5A62] leading-normal">
                    Eliminating confusion in diamond buying with certified 4C grading and cut symmetry analysis.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-[#E5E9EB] shadow-xs">
                  <Heart className="w-5 h-5 text-[#D4AF37] mb-2" />
                  <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-[#063F52] mb-1">
                    Heirloom Redesign
                  </h4>
                  <p className="font-sans text-[11px] text-[#5A5A62] leading-normal">
                    Transforming inherited or outdated jewelry into contemporary, wearable masterpieces.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-[#E5E9EB] shadow-xs">
                  <ShieldCheck className="w-5 h-5 text-[#D4AF37] mb-2" />
                  <h4 className="font-sans text-xs font-bold uppercase tracking-wider text-[#063F52] mb-1">
                    Karigar Safety &amp; Ethics
                  </h4>
                  <p className="font-sans text-[11px] text-[#5A5A62] leading-normal">
                    Our ethos actively supports mine workers and master karigars with dignity and safety.
                  </p>
                </div>
              </div>

            </div>

            {/* Direct CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-[#E5E9EB]">
              <button
                onClick={() => onOpenBooking("Bespoke Atelier Commission")}
                className="btn-atelier btn-atelier-teal py-3 px-6 text-xs"
              >
                <span>Book Consultation with Sneha</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#E5C158]" />
              </button>

              <a
                href="https://www.instagram.com/thejewelopera"
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-xs tracking-wider uppercase text-[#063F52] hover:text-[#D4AF37] font-semibold py-2 px-4 rounded-full border border-[#E5E9EB] bg-white transition-colors"
              >
                Follow @thejewelopera
              </a>
            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
}
