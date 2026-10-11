"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  CalendarDays,
  CheckCircle2,
  MessageCircle,
  Phone,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

interface AtelierBookingProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedCategory?: string;
}

const CATEGORIES = [
  "White Series™ Engagement Solitaire",
  "Decagon 10H&A Diamond Ring",
  "Zambian Emerald Haute Suite",
  "Wedding Bands & Eternity Rings",
  "Graduated Diamond River Necklace",
  "Custom Bespoke Commission",
];

const CONSULTATION_TYPES = [
  {
    id: "studio",
    label: "Private Studio Visit",
    sub: "In-person at Nagpur Atelier",
  },
  {
    id: "virtual",
    label: "Virtual Video Consultation",
    sub: "Private video session with Sneha",
  },
  {
    id: "whatsapp",
    label: "WhatsApp Concierge",
    sub: "Immediate styling & diamond specs",
  },
];

export default function AtelierBooking({
  isOpen,
  onClose,
  preselectedCategory,
}: AtelierBookingProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    category: preselectedCategory || "White Series™ Engagement Solitaire",
    date: "",
    consultationType: "studio",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [minDate, setMinDate] = useState("");

  useEffect(() => {
    setMinDate(new Date().toISOString().split("T")[0]);
  }, []);

  useEffect(() => {
    if (preselectedCategory) {
      setFormData((prev) => ({ ...prev, category: preselectedCategory }));
    }
  }, [preselectedCategory]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    onClose();
    setTimeout(() => {
      setStep(1);
      setSubmitted(false);
      setFormData({
        name: "",
        contact: "",
        category: "White Series™ Engagement Solitaire",
        date: "",
        consultationType: "studio",
        notes: "",
      });
    }, 300);
  };

  const isStep1Valid = formData.name && formData.contact && formData.consultationType;
  const isStep2Valid = formData.category && formData.date;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-[#111111]/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={{ duration: 0.3 }}
            className="relative w-full max-w-xl bg-white border border-[#EAE8E3] rounded-3xl shadow-2xl z-10 overflow-hidden my-auto p-8 sm:p-10"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-6 border-b border-[#EAE8E3] mb-6">
              <div>
                <span className="font-sans text-[10px] font-semibold tracking-[0.25em] uppercase text-[#C2A676] block mb-1">
                  THE JEWEL OPERA
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#111111] font-light uppercase tracking-wide">
                  Private Consultation
                </h3>
              </div>
              <button
                onClick={handleClose}
                className="p-2 text-[#5A5A62] hover:text-[#111111] hover:bg-[#FAFAF8] rounded-full transition-colors cursor-pointer"
                aria-label="Close booking modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submitted ? (
              /* Success State */
              <div className="text-center py-10">
                <div className="w-16 h-16 bg-[#FAFAF8] border border-[#EAE8E3] rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-8 h-8 text-[#C2A676]" />
                </div>
                <h4 className="font-serif text-2xl text-[#111111] uppercase tracking-wide mb-3">
                  Appointment Requested
                </h4>
                <p className="font-sans text-xs sm:text-sm text-[#5A5A62] max-w-sm mx-auto mb-8 leading-relaxed">
                  Thank you, <strong>{formData.name}</strong>. Sneha Parekh’s private atelier concierge will contact you via WhatsApp/Phone shortly to confirm your preferred time slot.
                </p>
                <button
                  onClick={handleClose}
                  className="btn-editorial btn-editorial-dark cursor-pointer"
                >
                  Return to Atelier
                </button>
              </div>
            ) : (
              /* Form State */
              <form onSubmit={handleSubmit}>
                {step === 1 ? (
                  <div className="space-y-6">
                    <div>
                      <label className="block font-sans text-[10px] uppercase tracking-[0.2em] text-[#8E8E98] mb-2">
                        Preferred Consultation Mode
                      </label>
                      <div className="grid grid-cols-1 gap-2.5">
                        {CONSULTATION_TYPES.map((type) => (
                          <button
                            key={type.id}
                            type="button"
                            onClick={() =>
                              setFormData((prev) => ({
                                ...prev,
                                consultationType: type.id,
                              }))
                            }
                            className={`p-3.5 text-left border rounded-xl transition-all cursor-pointer flex items-center justify-between ${
                              formData.consultationType === type.id
                                ? "bg-[#FAFAF8] border-[#111111] shadow-xs ring-1 ring-[#111111]"
                                : "bg-white border-[#EAE8E3] hover:border-[#C2A676]"
                            }`}
                          >
                            <div>
                              <p className="font-sans text-xs font-semibold tracking-wider text-[#111111] uppercase">
                                {type.label}
                              </p>
                              <p className="font-sans text-[10px] text-[#8E8E98]">
                                {type.sub}
                              </p>
                            </div>
                            {formData.consultationType === type.id && (
                              <CheckCircle2 className="w-4 h-4 text-[#111111]" />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block font-sans text-[10px] uppercase tracking-[0.2em] text-[#8E8E98] mb-1.5">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Aanya Singhania"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, name: e.target.value }))
                        }
                        className="w-full bg-[#FAFAF8] border border-[#EAE8E3] rounded-xl px-4 py-3 font-sans text-xs text-[#111111] outline-none focus:border-[#111111] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block font-sans text-[10px] uppercase tracking-[0.2em] text-[#8E8E98] mb-1.5">
                        WhatsApp / Contact Number
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.contact}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            contact: e.target.value,
                          }))
                        }
                        className="w-full bg-[#FAFAF8] border border-[#EAE8E3] rounded-xl px-4 py-3 font-sans text-xs text-[#111111] outline-none focus:border-[#111111] transition-colors"
                      />
                    </div>

                    <button
                      type="button"
                      disabled={!isStep1Valid}
                      onClick={() => setStep(2)}
                      className={`btn-editorial w-full mt-4 cursor-pointer ${
                        isStep1Valid
                          ? "btn-editorial-dark"
                          : "bg-neutral-200 text-neutral-400 cursor-not-allowed"
                      }`}
                    >
                      <span>Continue to Atelier Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div>
                      <label className="block font-sans text-[10px] uppercase tracking-[0.2em] text-[#8E8E98] mb-1.5">
                        Piece or Collection of Interest
                      </label>
                      <select
                        value={formData.category}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            category: e.target.value,
                          }))
                        }
                        className="w-full bg-[#FAFAF8] border border-[#EAE8E3] rounded-xl px-4 py-3 font-sans text-xs text-[#111111] outline-none focus:border-[#111111] transition-colors"
                      >
                        {CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block font-sans text-[10px] uppercase tracking-[0.2em] text-[#8E8E98] mb-1.5">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        required
                        min={minDate || undefined}
                        value={formData.date}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, date: e.target.value }))
                        }
                        className="w-full bg-[#FAFAF8] border border-[#EAE8E3] rounded-xl px-4 py-3 font-sans text-xs text-[#111111] outline-none focus:border-[#111111] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block font-sans text-[10px] uppercase tracking-[0.2em] text-[#8E8E98] mb-1.5">
                        Specific Diamond Specs / Ring Size (Optional)
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Desired carat weight (e.g. 2.0 ct), diamond cut, metal preference, or ring size..."
                        value={formData.notes}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, notes: e.target.value }))
                        }
                        className="w-full bg-[#FAFAF8] border border-[#EAE8E3] rounded-xl px-4 py-3 font-sans text-xs text-[#111111] outline-none focus:border-[#111111] transition-colors resize-none"
                      />
                    </div>

                    <div className="flex gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="btn-editorial btn-editorial-outline w-1/3 cursor-pointer"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        disabled={!isStep2Valid}
                        className={`btn-editorial w-2/3 cursor-pointer ${
                          isStep2Valid
                            ? "btn-editorial-dark"
                            : "bg-neutral-200 text-neutral-400 cursor-not-allowed"
                        }`}
                      >
                        Submit Consultation Request
                      </button>
                    </div>
                  </div>
                )}
              </form>
            )}

            <div className="mt-8 pt-4 border-t border-[#F0EFEA] flex items-center justify-center gap-2 text-[10px] font-sans text-[#8E8E98] uppercase tracking-widest">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C2A676]" />
              <span>Strict Privacy Guaranteed · Nagpur Atelier</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
