"use client";

import { Star, Quote } from "lucide-react";
import { LANDING_DATA } from "@/data/landingData";

export default function SocialProofSection() {
  return (
    <section className="bg-[var(--paper)] px-5 py-24 sm:px-8 lg:px-12 lg:py-32" aria-labelledby="proof-title">
      <div className="mx-auto max-w-[1280px]">
        {/* Section Header */}
        <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-[var(--ink)]/15 pb-8">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.28em] text-[var(--gold-deep)]">
              05 / RESULTADOS COMPROBADOS
            </p>
            <h2 id="proof-title" className="font-serif mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
              Lo que pasa <br />
              <em className="font-light not-italic text-[var(--gold-deep)]">cuando la operación se ordena.</em>
            </h2>
          </div>
          <span className="text-xs text-[var(--ink)]/60 max-w-xs font-normal">
            Historias reales de agencias e inmobiliarias que escalaron con RootGest Cloud.
          </span>
        </div>

        {/* Masonry Grid Container */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          
          {/* Card 1: Highlight Metric */}
          <div className="rounded-[28px] bg-[var(--navy)] text-white p-8 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center gap-1 text-[var(--gold)]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </div>
              <strong className="font-serif mt-6 block text-6xl font-bold text-[var(--gold)]">
                +40%
              </strong>
              <p className="mt-3 text-sm leading-relaxed text-white/80">
                más cierres de leads atendidos en los primeros 90 días de implementación.
              </p>
            </div>
            <div className="mt-8 border-t border-white/15 pt-4 text-[10px] uppercase tracking-widest text-white/50">
              Nortea Real Estate · Madrid
            </div>
          </div>

          {/* Card 2: Quote */}
          <div className="rounded-[28px] border border-[var(--ink)]/15 bg-white p-8 flex flex-col justify-between shadow-md">
            <div>
              <Quote className="size-8 text-[var(--gold-deep)] opacity-60" />
              <p className="font-serif mt-4 text-xl font-medium leading-snug text-[var(--ink)]">
                “La sindicación nos quitó una tarde completa cada semana. Ahora el catálogo sale sincronizado e impecable en todos lados.”
              </p>
            </div>
            <div className="mt-8 border-t border-[var(--ink)]/10 pt-4">
              <b className="block text-xs font-bold text-[var(--ink)]">Tomás Arrieta</b>
              <span className="text-[10px] text-[var(--ink)]/60">Director Comercial · Ladera Capital</span>
            </div>
          </div>

          {/* Card 3: Metric Saved Time */}
          <div className="rounded-[28px] border-2 border-[var(--gold)] bg-[var(--gold)] text-[var(--navy)] p-8 flex flex-col justify-between shadow-xl">
            <div>
              <strong className="font-serif block text-6xl font-bold">18h</strong>
              <p className="mt-3 text-sm leading-relaxed font-medium">
                ahorradas por equipo comercial cada semana en tareas administrativas.
              </p>
            </div>
            <div className="mt-8 border-t border-[var(--navy)]/20 pt-4 text-[10px] font-extrabold uppercase tracking-widest text-[var(--navy)]/70">
              Ladera Real · Monterrey
            </div>
          </div>

          {/* Card 4: Broker Testimonial */}
          {LANDING_DATA.testimonials.map((test) => (
            <div
              key={test.id}
              className="rounded-[28px] border border-[var(--ink)]/15 bg-white p-8 flex flex-col justify-between shadow-md"
            >
              <div>
                <p className="text-sm leading-relaxed text-[var(--ink)]/80">
                  “{test.quote}”
                </p>
                {test.metric && (
                  <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[var(--gold)]/10 px-3 py-1 text-xs font-bold text-[var(--gold-deep)]">
                    <span>{test.metric}</span>
                    <span className="font-normal text-[var(--ink)]/60">{test.metricLabel}</span>
                  </div>
                )}
              </div>
              <div className="mt-8 border-t border-[var(--ink)]/10 pt-4">
                <b className="block text-xs font-bold text-[var(--ink)]">{test.author}</b>
                <span className="text-[10px] text-[var(--ink)]/60">
                  {test.role} · {test.agency} ({test.location})
                </span>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
