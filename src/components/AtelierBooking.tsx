"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, Sparkles, MessageCircle, Calendar } from "lucide-react";

interface AtelierBookingProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedCategory?: string;
}

const CONSULTATION_TYPES = [
  {
    id: "studio",
    label: "Nagpur Atelier Visit",
    sub: "Private in-person viewing session",
  },
  {
    id: "virtual",
    label: "Virtual Video Consultation",
    sub: "1-on-1 video call with Sneha Parekh",
  },
  {
    id: "whatsapp",
    label: "Direct WhatsApp Concierge",
    sub: "Instant digital specs & high-res clips",
  },
];

export default function AtelierBooking({
  isOpen,
  onClose,
  preselectedCategory,
}: AtelierBookingProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    category: preselectedCategory || "Diamond Solitaires & Rings",
    date: "",
    consultationType: "studio",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: "",
        phone: "",
        email: "",
        city: "",
        category: "Diamond Solitaires & Rings",
        date: "",
        consultationType: "studio",
        notes: "",
      });
    }, 300);
  };

  const whatsappDirectMessage = encodeURIComponent(
    `Hello Sneha Parekh! I would like to book an atelier consultation for "${formData.category || preselectedCategory || 'Bespoke Jewelry'}". My name is ${formData.name || 'a client'}.`
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#063F52]/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.3 }}
            className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-[#D4AF37]/40 overflow-hidden z-10 my-auto"
          >
            {/* Header */}
            <div className="bg-[#063F52] text-white p-6 sm:p-7 relative border-b border-[rgba(212,175,55,0.25)]">
              <button
                onClick={handleClose}
                className="absolute top-6 right-6 p-1.5 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 mb-1.5 text-[#E5C158] text-[10px] tracking-[0.28em] uppercase font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>The Jewel Opera · Private Atelier</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal uppercase tracking-wide">
                Book Private Consultation
              </h3>

              <p className="font-sans text-xs text-white/80 mt-1 leading-relaxed">
                Connect directly with <strong>Sneha Parekh</strong> (Graduate Diamond Expert, GIA) for solitaire sourcing, bridal design, or heirloom rejuvenation.
              </p>
            </div>

            {/* Content Area */}
            <div className="p-6 sm:p-8">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-5 text-left">
                  
                  {/* Consultation Type Selector */}
                  <div>
                    <label className="block font-sans text-[10.5px] uppercase tracking-wider font-bold text-[#063F52] mb-2">
                      Select Preferred Experience:
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {CONSULTATION_TYPES.map((type) => {
                        const isSelected = formData.consultationType === type.id;
                        return (
                          <button
                            key={type.id}
                            type="button"
                            onClick={() =>
                              setFormData({ ...formData, consultationType: type.id })
                            }
                            className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                              isSelected
                                ? "bg-[#063F52] border-[#063F52] text-white shadow-xs"
                                : "bg-[#FDFBF7] border-[#E5E9EB] text-[#5A5A62] hover:border-[#D4AF37]"
                            }`}
                          >
                            <span className="block font-sans text-xs font-bold leading-tight">
                              {type.label}
                            </span>
                            <span className={`block text-[10px] mt-0.5 leading-snug ${isSelected ? "text-[#E5C158]" : "text-[#8E8E98]"}`}>
                              {type.sub}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Personal Information */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-sans text-[10.5px] uppercase tracking-wider font-semibold text-[#063F52] mb-1">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Radhika Sharma"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-xs font-sans bg-[#FDFBF7] border border-[#E5E9EB] rounded-xl outline-none focus:border-[#063F52] text-[#111111]"
                      />
                    </div>

                    <div>
                      <label className="block font-sans text-[10.5px] uppercase tracking-wider font-semibold text-[#063F52] mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-xs font-sans bg-[#FDFBF7] border border-[#E5E9EB] rounded-xl outline-none focus:border-[#063F52] text-[#111111]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-sans text-[10.5px] uppercase tracking-wider font-semibold text-[#063F52] mb-1">
                        Your City
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Nagpur / Mumbai / Delhi"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-xs font-sans bg-[#FDFBF7] border border-[#E5E9EB] rounded-xl outline-none focus:border-[#063F52] text-[#111111]"
                      />
                    </div>

                    <div>
                      <label className="block font-sans text-[10.5px] uppercase tracking-wider font-semibold text-[#063F52] mb-1">
                        Jewelry Interest
                      </label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-xs font-sans bg-[#FDFBF7] border border-[#E5E9EB] rounded-xl outline-none focus:border-[#063F52] text-[#111111] cursor-pointer"
                      >
                        <option value="Diamond Solitaires & Rings">Diamond Solitaires &amp; Rings</option>
                        <option value="Bridal Trousseau & Gemstones">Bridal Trousseau &amp; Gemstones</option>
                        <option value="Polki & Heirloom Redesign">Polki &amp; Heirloom Redesign</option>
                        <option value="Gold Kadas, Bangles & Hoops">Gold Kadas, Bangles &amp; Hoops</option>
                        <option value="Custom Bespoke Commission">Custom Bespoke Commission</option>
                      </select>
                    </div>
                  </div>

                  {/* Preferred Date & Notes */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-sans text-[10.5px] uppercase tracking-wider font-semibold text-[#063F52] mb-1">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-xs font-sans bg-[#FDFBF7] border border-[#E5E9EB] rounded-xl outline-none focus:border-[#063F52] text-[#111111]"
                      />
                    </div>

                    <div>
                      <label className="block font-sans text-[10.5px] uppercase tracking-wider font-semibold text-[#063F52] mb-1">
                        Special Notes / Requirements
                      </label>
                      <input
                        type="text"
                        placeholder="Carat preference, budget, occasion..."
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-xs font-sans bg-[#FDFBF7] border border-[#E5E9EB] rounded-xl outline-none focus:border-[#063F52] text-[#111111]"
                      />
                    </div>
                  </div>

                  {/* Submission Actions */}
                  <div className="pt-3 space-y-2.5">
                    <button
                      type="submit"
                      className="w-full btn-atelier btn-atelier-teal py-3 text-xs flex items-center justify-center gap-2"
                    >
                      <Calendar className="w-4 h-4 text-[#E5C158]" />
                      <span>Confirm Private Appointment Request</span>
                    </button>

                    <a
                      href={`https://wa.me/919823000000?text=${whatsappDirectMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full btn-atelier btn-atelier-gold text-xs py-2.5 flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4 text-[#063F52]" />
                      <span>Skip Form &amp; Chat on WhatsApp Directly</span>
                    </a>
                  </div>

                  <p className="text-[10px] text-center text-[#8E8E98] tracking-wider uppercase">
                    🔒 Strict Confidentiality Guaranteed · Private Salon in Nagpur &amp; Pan-India Virtual
                  </p>

                </form>
              ) : (
                /* Success View */
                <div className="text-center py-8 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#063F52] text-[#E5C158] flex items-center justify-center mx-auto shadow-lg border border-[#D4AF37]">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-serif text-2xl text-[#063F52]">
                    Appointment Request Received
                  </h4>
                  <p className="font-sans text-xs text-[#5A5A62] max-w-sm mx-auto leading-relaxed">
                    Thank you, <strong>{formData.name}</strong>. Sneha Parekh or our private atelier concierge will contact you via WhatsApp / Phone shortly to confirm your session.
                  </p>
                  
                  <div className="pt-4 flex justify-center gap-3">
                    <a
                      href={`https://wa.me/919823000000?text=${whatsappDirectMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-atelier btn-atelier-teal text-xs py-2.5 px-5"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#E5C158]" />
                      <span>Open WhatsApp Now</span>
                    </a>
                    <button
                      onClick={handleClose}
                      className="btn-atelier btn-atelier-outline text-xs py-2.5 px-5"
                    >
                      Close
                    </button>
                  </div>
                </div>
              )}
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
