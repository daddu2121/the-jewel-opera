"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";

interface MediaAndCraftProps {
  onOpenBooking: () => void;
  onExploreCuts: () => void;
}

export default function MediaAndCraft({
  onOpenBooking,
  onExploreCuts,
}: MediaAndCraftProps) {
  return (
    <section id="media" className="py-20 lg:py-28 bg-transparent border-b border-[#EAE8E3]">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12">
        
        {/* Two Grand Editorial Cards Matching Screenshot 3 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Card 1: Media / Optical Ripple Video Portal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group relative h-[460px] sm:h-[540px] overflow-hidden rounded-3xl border border-[#EAE8E3]/60 bg-black flex flex-col justify-end p-8 sm:p-12 cursor-pointer shadow-[0_16px_40px_rgba(0,0,0,0.08)] hover:shadow-[0_24px_50px_rgba(0,0,0,0.12)] transition-all duration-500"
            onClick={onExploreCuts}
          >
            {/* Background Image: Diamond Ripple (Inspired directly by Screenshot 3) */}
            <Image
              src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1200&q=85"
              alt="Diamond Optical Performance Media"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover opacity-85 group-hover:scale-104 transition-transform duration-700 ease-out brightness-90 contrast-110"
            />

            {/* Subtle Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

            {/* Content Overlay */}
            <div className="relative z-10 flex flex-col items-center text-center">
              <span className="font-serif text-3xl sm:text-4xl text-white tracking-[0.16em] uppercase font-light mb-4">
                MEDIA
              </span>

              {/* Hairline Divider */}
              <div className="w-16 h-[1.5px] bg-white rounded-full mb-6 group-hover:w-24 transition-all duration-300" />

              <span className="font-sans text-xs tracking-[0.25em] uppercase text-white/95 font-medium flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 group-hover:bg-white/20 group-hover:text-white transition-all">
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Explore Our Films & Craft</span>
              </span>
            </div>
          </motion.div>

          {/* Card 2: Why The Jewel Opera / Three-Stone Ring Portal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="group relative h-[460px] sm:h-[540px] overflow-hidden rounded-3xl border border-[#EAE8E3]/60 bg-black flex flex-col justify-end p-8 sm:p-12 cursor-pointer shadow-[0_16px_40px_rgba(0,0,0,0.08)] hover:shadow-[0_24px_50px_rgba(0,0,0,0.12)] transition-all duration-500"
            onClick={onOpenBooking}
          >
            {/* Background Image: Ring on grey/metal background (Inspired directly by Screenshot 3) */}
            <Image
              src="https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=1200&q=85"
              alt="Why The Jewel Opera Atelier Philosophy"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover opacity-85 group-hover:scale-104 transition-transform duration-700 ease-out brightness-90 contrast-110"
            />

            {/* Subtle Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

            {/* Content Overlay */}
            <div className="relative z-10 flex flex-col items-center text-center">
              <span className="font-serif text-3xl sm:text-4xl text-white tracking-[0.16em] uppercase font-light mb-4">
                WHY THE JEWEL OPERA
              </span>

              {/* Hairline Divider */}
              <div className="w-16 h-[1.5px] bg-white rounded-full mb-6 group-hover:w-24 transition-all duration-300" />

              <span className="font-sans text-xs tracking-[0.25em] uppercase text-white/95 font-medium flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 group-hover:bg-white/20 group-hover:text-white transition-all">
                <span>Find Out More</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
