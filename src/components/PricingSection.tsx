"use client";

import { useState } from "react";
import { Check, Sparkles, ChevronDown, ChevronUp } from "lucide-react";
import { LANDING_DATA } from "@/data/landingData";

export default function PricingSection() {
  const [showComparison, setShowComparison] = useState(true);

  return (
    <section id="planes" className="bg-[var(--paper)] text-[var(--ink)] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1280px]">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end border-b border-[var(--ink)]/15 pb-10">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.28em] text-[var(--gold-deep)]">
              03 / PLANES CLAROS Y ESCALABLES
            </p>
            <h2 className="font-serif mt-3 max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
              La escala que tu operación necesita.
            </h2>
          </div>
          <p className="max-w-xs text-xs sm:text-sm leading-relaxed text-[var(--ink)]/65 font-normal">
            Empieza con control. Sube de nivel cuando tu equipo e inventario te lo pidan.
          </p>
        </div>

        {/* Value Ramp Elevated Cards (from Nexo OS) */}
        <div className="mt-14 grid items-end gap-6 md:grid-cols-3">
          {LANDING_DATA.pricingTiers.map((tier) => (
            <article
              key={tier.id}
              className={`rounded-[28px] p-7 transition-all flex flex-col justify-between ${
                tier.highlight
                  ? "border-2 border-[var(--gold)] bg-[var(--gold)] text-[var(--navy)] shadow-2xl md:min-h-[460px] relative z-10"
                  : "border border-[var(--ink)]/15 bg-white text-[var(--ink)] shadow-md md:min-h-[380px]"
              }`}
            >
              <div>
                {/* Badge Header */}
                <div className="flex items-center justify-between">
                  <span
                    className={`text-[10px] font-extrabold uppercase tracking-[0.2em] ${
                      tier.highlight ? "text-[var(--navy)]" : "text-[var(--gold-deep)]"
                    }`}
                  >
                    {tier.name}
                  </span>
                  <span
                    className={`text-[10px] font-bold ${
                      tier.highlight ? "text-[var(--navy)]/70" : "text-[var(--ink)]/50"
                    }`}
                  >
                    {tier.agents}
                  </span>
                </div>

                {tier.badge && (
                  <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--navy)] px-3 py-1 text-[9px] font-extrabold uppercase tracking-widest text-[var(--gold)]">
                    <Sparkles className="size-3" />
                    <span>{tier.badge}</span>
                  </div>
                )}

                <h3 className="font-serif mt-6 text-3xl font-bold">{tier.name}</h3>
                <p
                  className={`mt-2 text-xs leading-relaxed ${
                    tier.highlight ? "text-[var(--navy)]/80 font-medium" : "text-[var(--ink)]/65"
                  }`}
                >
                  {tier.description}
                </p>

                {/* Features List */}
                <ul className="mt-6 space-y-3 text-xs">
                  {tier.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Check
                        className={`size-4 shrink-0 mt-0.5 ${
                          tier.highlight ? "text-[var(--navy)] font-bold" : "text-[var(--gold-deep)]"
                        }`}
                      />
                      <span className={tier.highlight ? "font-medium" : "text-[var(--ink)]/80"}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price & CTA */}
              <div className="mt-8 border-t border-current/15 pt-6">
                <div className="flex items-baseline gap-1">
                  <span className="font-serif text-4xl font-bold">{tier.price}</span>
                  <span
                    className={`text-xs ${
                      tier.highlight ? "text-[var(--navy)]/70" : "text-[var(--ink)]/50"
                    }`}
                  >
                    {tier.period}
                  </span>
                </div>

                <a
                  href="#footer"
                  className={`mt-5 block w-full rounded-2xl py-3.5 text-center text-[10px] font-extrabold uppercase tracking-[0.18em] transition-all ${
                    tier.highlight
                      ? "bg-[var(--navy)] text-white hover:bg-[var(--navy-soft)] shadow-lg"
                      : "bg-[var(--navy)] text-white hover:bg-[var(--gold-deep)]"
                  }`}
                >
                  {tier.cta}
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Toggle Comparison Table */}
        <div className="mt-14">
          <button
            type="button"
            onClick={() => setShowComparison(!showComparison)}
            className="flex items-center justify-between w-full border-t border-[var(--ink)]/15 pt-6 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[var(--gold-deep)] hover:opacity-80 transition-opacity"
          >
            <span>Comparativa detallada de funcionalidades</span>
            {showComparison ? <ChevronUp className="size-5" /> : <ChevronDown className="size-5" />}
          </button>

          {showComparison && (
            <div className="mt-6 overflow-x-auto rounded-[24px] border border-[var(--ink)]/10 bg-white shadow-lg animate-fade-in">
              <table className="w-full min-w-[720px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[var(--ink)]/10 bg-[var(--sand)]/50 text-[10px] font-extrabold uppercase tracking-widest text-[var(--ink)]/60">
                    <th className="p-4 w-2/5">Módulo / Funcionalidad</th>
                    <th className="p-4">PRO</th>
                    <th className="p-4 text-[var(--gold-deep)]">PREMIUM</th>
                    <th className="p-4">AGENCIA</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--ink)]/10">
                  {LANDING_DATA.comparisonRows.map((row, idx) => (
                    <tr key={idx} className="hover:bg-black/[0.02]">
                      <td className="p-4 font-bold text-[var(--ink)]">{row.feature}</td>
                      <td className="p-4 text-[var(--ink)]/70">{row.pro}</td>
                      <td className="p-4 font-semibold text-[var(--navy)] bg-[var(--gold)]/10">{row.premium}</td>
                      <td className="p-4 text-[var(--ink)]/70">{row.agencia}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
