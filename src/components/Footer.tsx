"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, ShieldCheck, Award, Check } from "lucide-react";
import Logo from "./Logo";
import { CATEGORIES, BRAND_DETAILS, MaterialCategory } from "@/data/products";

interface FooterProps {
  onOpenBooking: (category?: string) => void;
  onSelectCategory: (cat: string) => void;
}

export default function Footer({ onOpenBooking, onSelectCategory }: FooterProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  const handleCategoryNav = (cat: string) => {
    onSelectCategory(cat);
    const el = document.getElementById("catalog");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#063F52] text-white border-t border-[rgba(212,175,55,0.25)] relative overflow-hidden">
      
      {/* ─── The Privé Salon Newsletter Strip ─── */}
      <div className="border-b border-white/10 py-12 px-4 sm:px-8 lg:px-12 bg-[#043343]">
        <div className="max-w-screen-2xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="text-center lg:text-left">
            <span className="font-sans text-[10.5px] tracking-[0.3em] uppercase text-[#E5C158] font-bold block mb-1">
              The Privé Salon
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-white uppercase tracking-wide font-normal">
              Receive Curated Catalogues &amp; Private Previews
            </h3>
            <p className="font-sans text-xs text-white/70 mt-1 max-w-xl">
              Be the first to view newly finished solitaires, rare untreated gemstones, and private exhibition invitations across India.
            </p>
          </div>

          <form
            onSubmit={handleSubscribe}
            className="flex items-center w-full lg:w-auto max-w-md bg-white/10 border border-[#D4AF37]/40 rounded-full p-1.5 backdrop-blur-md shadow-inner"
          >
            <input
              type="email"
              required
              placeholder="Enter your confidential email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-transparent px-5 py-2.5 font-sans text-xs text-white outline-none placeholder:text-white/50 w-full sm:w-64"
            />
            <button
              type="submit"
              className="btn-atelier btn-atelier-gold shrink-0 text-[10px] px-6 py-2.5 rounded-full"
            >
              {subscribed ? (
                <span className="flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" />
                  Subscribed
                </span>
              ) : (
                "Request Access"
              )}
            </button>
          </form>
        </div>
      </div>

      {/* ─── Main Footer Columns ─── */}
      <div className="max-w-screen-2xl mx-auto py-16 px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 text-left">
          
          {/* Brand Identity Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3 mb-4 group">
              <Logo size={42} />
              <div>
                <span className="font-serif text-2xl tracking-[0.22em] uppercase text-white font-normal block leading-tight">
                  THE JEWEL OPERA
                </span>
                <span className="font-sans text-[9.5px] tracking-[0.36em] uppercase text-[#E5C158] font-bold">
                  BY SNEHA PAREKH
                </span>
              </div>
            </Link>

            <p className="font-serif italic text-sm text-[#E5C158] leading-relaxed mb-4 max-w-sm">
              &ldquo;{BRAND_DETAILS.tagline}&rdquo;
            </p>

            <p className="font-sans text-xs text-white/70 leading-relaxed mb-6 max-w-sm">
              Originally founded by <strong>Darshana Parekh</strong>. A 4th-generation legacy led by Sneha Parekh (Graduate Diamond Expert, GIA). Bespoke fine jewelry atelier serving clients in Nagpur, Maharashtra and across India.
            </p>

            <div className="flex items-center gap-3 text-xs">
              <button
                onClick={() => onOpenBooking()}
                className="btn-atelier btn-atelier-gold text-[10px] py-2 px-4 shadow-sm"
              >
                Book Private Viewing
              </button>
              <a
                href="https://wa.me/919823000000"
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-xs tracking-wider uppercase text-[#E5C158] hover:text-white flex items-center gap-1.5 transition-colors"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Column 2: Material Categories */}
          <div className="lg:col-span-3">
            <h4 className="font-sans text-[11px] font-bold tracking-[0.25em] uppercase text-[#E5C158] mb-4">
              Noble Categories
            </h4>
            <ul className="space-y-2.5 font-sans text-xs text-white/80">
              {CATEGORIES.map((cat: MaterialCategory) => (
                <li key={cat}>
                  <button
                    onClick={() => handleCategoryNav(cat)}
                    className="hover:text-[#E5C158] transition-colors cursor-pointer text-left"
                  >
                    {cat}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => handleCategoryNav("all")}
                  className="text-[#E5C158] hover:underline cursor-pointer"
                >
                  View All 23 Creations →
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Atelier Services & Gemology */}
          <div className="lg:col-span-2">
            <h4 className="font-sans text-[11px] font-bold tracking-[0.25em] uppercase text-[#E5C158] mb-4">
              Atelier Services
            </h4>
            <ul className="space-y-2.5 font-sans text-xs text-white/80">
              <li>
                <a href="#cuts" className="hover:text-[#E5C158] transition-colors">
                  GIA Diamond Consultancy
                </a>
              </li>
              <li>
                <button
                  onClick={() => onOpenBooking("Heirloom Redesign")}
                  className="hover:text-[#E5C158] transition-colors cursor-pointer text-left"
                >
                  Heirloom Redesign
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenBooking("Bridal Trousseau")}
                  className="hover:text-[#E5C158] transition-colors cursor-pointer text-left"
                >
                  Bridal Trousseau
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenBooking("Engagement Solitaire")}
                  className="hover:text-[#E5C158] transition-colors cursor-pointer text-left"
                >
                  Engagement Rings
                </button>
              </li>
              <li>
                <a href="#founder" className="hover:text-[#E5C158] transition-colors">
                  4th-Gen Heritage
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Studio Contact & Location */}
          <div className="lg:col-span-3">
            <h4 className="font-sans text-[11px] font-bold tracking-[0.25em] uppercase text-[#E5C158] mb-4">
              Atelier Contact
            </h4>
            <div className="space-y-3 font-sans text-xs text-white/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E5C158] shrink-0 mt-0.5" />
                <span>
                  Private Studio: Nagpur, Maharashtra, India <br />
                  <span className="text-white/60 text-[11px]">
                    (Appointments Available Nationwide &amp; Online)
                  </span>
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#E5C158] shrink-0" />
                <a
                  href="https://wa.me/919823000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E5C158] transition-colors"
                >
                  WhatsApp: +91 98230 00000
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#E5C158] shrink-0" />
                <a
                  href="mailto:atelier@thejewelopera.com"
                  className="hover:text-[#E5C158] transition-colors"
                >
                  atelier@thejewelopera.com
                </a>
              </div>

              <div className="pt-2 flex items-center gap-3">
                <a
                  href="https://www.instagram.com/thejewelopera"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs uppercase tracking-wider text-[#E5C158] hover:underline"
                >
                  Instagram @thejewelopera
                </a>
                <span>·</span>
                <a
                  href="https://www.facebook.com/share/1BqF7jc534/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs uppercase tracking-wider text-[#E5C158] hover:underline"
                >
                  Facebook
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* ─── Bottom Hairline Copyright & Guarantee ─── */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-[11px] font-sans text-white/60 gap-4">
          <p>
            © 2026 The Jewel Opera by Sneha Parekh. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4 text-[#E5C158]">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              100% BIS Hallmarked Gold
            </span>
            <span>·</span>
            <span className="flex items-center gap-1">
              <Award className="w-3.5 h-3.5" />
              GIA / IGI Certified Diamonds
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
