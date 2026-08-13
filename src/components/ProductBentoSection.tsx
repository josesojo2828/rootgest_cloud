"use client";

import { MapPin, ArrowUpRight, Radio, CheckCircle, PieChart, Layers } from "lucide-react";
import { LANDING_DATA } from "@/data/landingData";

export default function ProductBentoSection() {
  const { crm, technicalSheet, analytics, syndication } = LANDING_DATA.bentoFeatures;

  return (
    <section id="producto" className="bg-[var(--navy)] text-white px-5 py-24 sm:px-8 lg:px-12 lg:py-32" aria-labelledby="system-title">
      <div className="mx-auto max-w-[1280px]">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end border-b border-white/10 pb-8">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.28em] text-[var(--gold)]">
              02 / EL SISTEMA DE OPERACIÓN
            </p>
            <h2 id="system-title" className="font-serif mt-3 max-w-xl text-4xl font-bold leading-tight sm:text-5xl">
              Todo el negocio. <br />
              <span className="text-white/45 font-light">Una sola mirada.</span>
            </h2>
          </div>
          <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.18em] text-white/50 bg-white/5 px-4 py-2 rounded-full border border-white/10">
            <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Workspace en vivo</span>
            <span className="hidden sm:inline">/ 09:41:22</span>
          </div>
        </div>

        {/* Bento Grid Container */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:grid-rows-[auto_auto]">
          
          {/* Bento Card 1: CRM Pipeline (7 cols) */}
          <article className="bento-card rounded-[28px] border border-white/15 bg-white/[0.05] p-6 lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs border-b border-white/10 pb-4">
                <span className="font-bold text-white flex items-center gap-2">
                  <Layers className="size-4 text-[var(--gold)]" />
                  {crm.title}
                </span>
                <span className="text-white/50 text-[11px]">{crm.leadCount}</span>
              </div>

              {/* Pipeline Columns */}
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {crm.stages.map((stage) => (
                  <div key={stage.label}>
                    <span className="text-[9px] font-extrabold uppercase tracking-wider text-white/40">
                      {stage.label}
                    </span>
                    <div className="mt-3 space-y-2">
                      {stage.items.map((item, idx) => (
                        <div
                          key={idx}
                          className={`rounded-xl border p-3 leading-snug text-xs transition-all ${
                            item.active
                              ? "border-[var(--gold)] bg-[var(--gold)]/10 text-white shadow-[0_4px_15px_rgba(212,175,55,0.15)]"
                              : item.win
                              ? "border-emerald-500/40 bg-emerald-500/10 text-white"
                              : "border-white/10 bg-white/[0.07] text-white/80"
                          }`}
                        >
                          <span className="block font-medium">{item.name}</span>
                          <b
                            className={`font-bold block mt-1 ${
                              item.win ? "text-emerald-400" : "text-[var(--gold)]"
                            }`}
                          >
                            {item.price}
                          </b>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-[11px] text-white/50">
              <span>Próxima acción: 6 leads sin asignar</span>
              <a href="#planes" className="text-[var(--gold)] font-bold flex items-center gap-1 hover:underline">
                <span>Abrir CRM completo</span>
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </article>

          {/* Bento Card 2: Property Technical Sheet (5 cols) */}
          <article className="bento-card rounded-[28px] border border-white/15 bg-[#102342] p-6 lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs border-b border-white/10 pb-4">
                <span className="font-bold text-white">{technicalSheet.title}</span>
                <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-[10px] font-bold text-emerald-400">
                  {technicalSheet.status}
                </span>
              </div>

              {/* Map Preview Simulation */}
              <div className="map-art relative mt-5 h-36 overflow-hidden rounded-2xl p-4 shadow-inner">
                <div className="absolute bottom-3 left-3 z-10 flex items-center gap-2 rounded-xl bg-white/90 px-3 py-1.5 text-[10px] font-bold text-[var(--navy)] shadow-md">
                  <MapPin className="size-3.5 text-emerald-700" />
                  <span>{technicalSheet.address}</span>
                </div>
                <div className="absolute left-[30%] top-[25%] z-10 grid size-8 place-items-center rounded-full border-4 border-emerald-600/30 bg-white/40 animate-ping" />
              </div>

              {/* Specs Grid */}
              <div className="mt-5 grid grid-cols-3 gap-3 text-center border-t border-white/10 pt-4">
                {technicalSheet.specs.map((spec) => (
                  <div key={spec.label} className="bg-white/5 rounded-xl p-2.5">
                    <span className="block text-[10px] text-white/50 uppercase tracking-wider">
                      {spec.label}
                    </span>
                    <b className="mt-1 block text-sm text-white font-bold">{spec.value}</b>
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* Bento Card 3: Analytics & BI (5 cols) */}
          <article className="bento-card rounded-[28px] border border-white/15 bg-white/[0.05] p-6 lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs border-b border-white/10 pb-4">
                <span className="font-bold text-white flex items-center gap-2">
                  <PieChart className="size-4 text-[var(--gold)]" />
                  {analytics.title}
                </span>
                <span className="text-[10px] text-white/40 uppercase tracking-wider">Conversión</span>
              </div>

              <div className="mt-6 flex items-center gap-6">
                {/* Donut Chart Visual */}
                <div className="relative grid size-28 shrink-0 place-items-center rounded-full bg-[conic-gradient(#D4AF37_0_68%,rgba(255,255,255,0.15)_68%_100%)] p-2">
                  <div className="grid size-[80px] place-items-center rounded-full bg-[var(--navy)] text-center">
                    <b className="font-serif text-2xl text-white font-bold">{analytics.conversionRate}</b>
                    <span className="text-[8px] uppercase tracking-wider text-white/40">Leads</span>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-white/70">
                  <div className="flex items-center gap-2">
                    <span className="size-2.5 rounded-full bg-[var(--gold)]" />
                    <span>{analytics.metric1}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="size-2.5 rounded-full bg-white/30" />
                    <span>{analytics.metric2}</span>
                  </div>
                  <div className="pt-2 text-xs text-emerald-400 font-bold flex items-center gap-1">
                    <CheckCircle className="size-3.5" />
                    <span>{analytics.growth}</span>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* Bento Card 4: Syndication (7 cols) */}
          <article className="bento-card rounded-[28px] border border-[var(--gold)]/50 bg-[var(--gold)] p-6 text-[var(--navy)] lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-extrabold uppercase tracking-wider">{syndication.title}</span>
                <Radio className="size-5 text-[var(--navy)]" />
              </div>
              <p className="mt-3 max-w-md text-xs leading-relaxed text-[var(--navy)]/80 font-medium">
                {syndication.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {syndication.channels.map((channel) => (
                  <span
                    key={channel}
                    className="rounded-xl bg-[var(--navy)] px-4 py-2 text-xs font-bold text-white shadow-md"
                  >
                    {channel}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[var(--navy)]/20 pt-4 text-[10px] uppercase tracking-widest font-extrabold text-[var(--navy)]/70">
              <span>Sincronización multi-canal activa</span>
              <span>12 inmuebles live</span>
            </div>
          </article>

        </div>
      </div>
    </section>
  );
}
