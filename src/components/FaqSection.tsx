"use client";

import { useState } from "react";
import { Plus, Minus, HelpCircle } from "lucide-react";
import { LANDING_DATA } from "@/data/landingData";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="bg-[var(--sand)] px-5 py-24 sm:px-8 lg:px-12 lg:py-32" aria-labelledby="faq-title">
      <div className="mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        
        {/* Left Column Header */}
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-[0.28em] text-[var(--gold-deep)]">
            06 / PREGUNTAS FRECUENTES
          </p>
          <h2 id="faq-title" className="font-serif mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            Las respuestas, <br />
            <em className="font-light not-italic text-[var(--gold-deep)]">sin letra pequeña.</em>
          </h2>
          <p className="mt-5 max-w-sm text-xs sm:text-sm leading-relaxed text-[var(--ink)]/65">
            Si tenés dudas sobre la migración, la seguridad de tus datos o la configuración del dominio, nuestro equipo te acompaña.
          </p>
          <a
            href="#footer"
            className="mt-8 inline-flex items-center gap-2 border-b-2 border-[var(--gold-deep)] pb-1 text-[11px] font-extrabold uppercase tracking-wider text-[var(--navy)] hover:text-[var(--gold-deep)] transition-colors"
          >
            <HelpCircle className="size-4 text-[var(--gold-deep)]" />
            <span>Hablar con un Especialista</span>
          </a>
        </div>

        {/* Right Accordion List */}
        <div className="space-y-4">
          {LANDING_DATA.faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all ${
                  isOpen
                    ? "border-[var(--gold-deep)] bg-white shadow-lg"
                    : "border-[var(--ink)]/15 bg-white/60 hover:bg-white"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="flex w-full cursor-pointer items-center justify-between p-5 text-left sm:p-6"
                >
                  <span className="font-bold text-sm sm:text-base text-[var(--ink)] pr-4">
                    {faq.question}
                  </span>
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[var(--sand)] text-[var(--gold-deep)]">
                    {isOpen ? <Minus className="size-4" /> : <Plus className="size-4" />}
                  </span>
                </button>
                {isOpen && (
                  <div className="border-t border-[var(--ink)]/10 px-5 pb-6 pt-4 sm:px-6 text-xs sm:text-sm leading-relaxed text-[var(--ink)]/70 animate-fade-in">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
