"use client";

import { useState } from "react";
import Link from "next/link";
import {
  MessageCircle,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Award,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

interface FooterProps {
  onOpenBooking: () => void;
}

export default function Footer({ onOpenBooking }: FooterProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-white border-t border-[#EAE8E3]">
      
      {/* Newsletter / Salon Access Band */}
      <div className="border-b border-[#EAE8E3] py-14 px-6 lg:px-12 bg-[#FAFAF8]">
        <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#C2A676] block mb-1">
              THE PRIVÉ SALON
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#111111] uppercase tracking-wide font-light">
              Receive Archival Catalogues & Private Previews
            </h3>
            <p className="font-sans text-xs text-[#5A5A62] mt-1 tracking-wide">
              Invitation-only access to new White Series™ diamond cut releases and rare gem acquisitions.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="flex items-center w-full md:w-auto max-w-md bg-white border border-[#EAE8E3] rounded-full p-1.5 shadow-xs focus-within:border-[#C2A676] transition-all">
            <input
              type="email"
              required
              placeholder="Enter your private email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-transparent px-5 py-2.5 font-sans text-xs text-[#111111] outline-none placeholder:text-[#8E8E98] w-full sm:w-64"
            />
            <button
              type="submit"
              className="btn-editorial btn-editorial-dark shrink-0 cursor-pointer text-[10px] px-6 py-2.5 rounded-full"
            >
              {subscribed ? "Subscribed" : "Request Access"}
            </button>
          </form>
        </div>
      </div>

      {/* Main Footer Links & Information */}
      <div className="max-w-screen-2xl mx-auto py-16 px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Col */}
          <div className="lg:col-span-2">
            <span className="font-serif text-2xl sm:text-3xl tracking-[0.25em] uppercase text-[#111111] font-normal block mb-1">
              THE JEWEL OPERA
            </span>
            <span className="font-sans text-[9px] tracking-[0.35em] uppercase text-[#8E8E98] block mb-6">
              ATELIER SNEHA PAREKH
            </span>
            <p className="font-sans text-xs text-[#5A5A62] leading-relaxed max-w-sm mb-6">
              A bespoke fine jewelry atelier founded in Nagpur, dedicated to the mathematical perfection of diamond light return, rare untreated gemstones, and master karigar craftsmanship.
            </p>
            <div className="flex items-center gap-4 text-xs font-sans text-[#111111]">
              <button
                onClick={onOpenBooking}
                className="btn-editorial btn-editorial-outline text-[10px] py-2 px-4 cursor-pointer"
              >
                Book Private Viewing
              </button>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs uppercase tracking-widest text-[#5A5A62] hover:text-[#111111] transition-colors flex items-center gap-1.5"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#C2A676]" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Col 2: White Series & Collections */}
          <div>
            <h4 className="font-sans text-[11px] font-semibold tracking-[0.25em] uppercase text-[#111111] mb-5">
              Creations
            </h4>
            <ul className="space-y-3 font-sans text-xs text-[#5A5A62]">
              <li>
                <a href="#cuts" className="hover:text-[#111111] transition-colors">
                  White Series™ Cuts
                </a>
              </li>
              <li>
                <a href="#solitaires" className="hover:text-[#111111] transition-colors">
                  Engagement Solitaires
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-[#111111] transition-colors">
                  Haute Diamond Suites
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-[#111111] transition-colors">
                  Zambian Emerald Heirlooms
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-[#111111] transition-colors">
                  Bands & Eternity Rings
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Atelier Heritage */}
          <div>
            <h4 className="font-sans text-[11px] font-semibold tracking-[0.25em] uppercase text-[#111111] mb-5">
              Atelier
            </h4>
            <ul className="space-y-3 font-sans text-xs text-[#5A5A62]">
              <li>
                <a href="#media" className="hover:text-[#111111] transition-colors">
                  The Sneha Parekh Craft
                </a>
              </li>
              <li>
                <a href="#media" className="hover:text-[#111111] transition-colors">
                  Optical Light Performance
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-[#111111] transition-colors">
                  BIS Hallmarking Standards
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-[#111111] transition-colors">
                  GIA & IGI Dossiers
                </a>
              </li>
              <li>
                <button
                  onClick={onOpenBooking}
                  className="hover:text-[#111111] transition-colors text-left cursor-pointer"
                >
                  Nagpur Studio Appointments
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Private Concierge */}
          <div>
            <h4 className="font-sans text-[11px] font-semibold tracking-[0.25em] uppercase text-[#111111] mb-5">
              Nagpur Atelier
            </h4>
            <div className="space-y-3 font-sans text-xs text-[#5A5A62]">
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#C2A676] shrink-0 mt-0.5" />
                <span>Civil Lines / Ramdaspeth, Nagpur, Maharashtra, India</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#C2A676] shrink-0" />
                <span>+91 98765 43210</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#C2A676] shrink-0" />
                <span>concierge@thejewelopera.com</span>
              </p>
              <p className="text-[10px] text-[#8E8E98] tracking-wider pt-2">
                Tuesday – Sunday · 11:00 AM – 7:30 PM <br />
                Strictly by prior appointment.
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Hallmark Bar & Copyright */}
        <div className="mt-16 pt-8 border-t border-[#EAE8E3] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans text-[10px] text-[#8E8E98] tracking-widest uppercase">
            © 2026 The Jewel Opera by Sneha Parekh. All Rights Reserved.
          </p>

          <div className="flex items-center gap-6 font-sans text-[10px] text-[#8E8E98] uppercase tracking-wider">
            <span>BIS 750 / 950 Hallmark</span>
            <span>·</span>
            <span>GIA Laser Inscribed</span>
            <span>·</span>
            <span>IGI Certified</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
