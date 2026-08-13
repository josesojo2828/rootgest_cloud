"use client";

import { TrendingUp, Award, DollarSign } from "lucide-react";

export default function BackOfficeSection() {
  return (
    <section className="bg-[var(--navy-dark)] text-white border-t border-b border-white/10" aria-labelledby="bi-title">
      <div className="mx-auto grid max-w-[1280px] lg:grid-cols-[38%_62%]">
        
        {/* Left Callout Side */}
        <div className="flex min-h-[500px] flex-col justify-between bg-[var(--navy)] px-8 py-12 sm:px-12 lg:px-16 border-b lg:border-b-0 lg:border-r border-white/15">
          <div>
            <div className="flex justify-between text-[10px] font-extrabold uppercase tracking-[0.24em] text-[var(--gold)]">
              <span>04 / BACK OFFICE & BI</span>
              <span>MEDICIÓN 360°</span>
            </div>
            <h2 id="bi-title" className="font-serif mt-6 text-4xl sm:text-5xl font-bold leading-none">
              Ver el negocio <br />
              <em className="not-italic text-[var(--gold)] font-light">con otra altura.</em>
            </h2>
            <p className="mt-6 text-xs sm:text-sm leading-relaxed text-white/65">
              Comisiones, cierres y conversiones en un tablero en tiempo real que habla el idioma de tu agencia inmobiliaria.
            </p>
          </div>

          <div className="flex gap-8 border-t border-white/15 pt-6">
            <div>
              <strong className="font-serif text-3xl sm:text-4xl text-[var(--gold)] font-bold">+40%</strong>
              <span className="mt-1 block text-[10px] uppercase tracking-wider text-white/50">
                cierre de leads
              </span>
            </div>
            <div>
              <strong className="font-serif text-3xl sm:text-4xl text-white font-bold">18h</strong>
              <span className="mt-1 block text-[10px] uppercase tracking-wider text-white/50">
                ahorradas / semana
              </span>
            </div>
          </div>
        </div>

        {/* Right Dashboard Interactive Mockup */}
        <div className="relative px-6 py-12 sm:px-10 lg:px-16 lg:py-16 bg-[var(--sand)] text-[var(--navy)]">
          <div className="glass-panel-dark relative z-10 rounded-[28px] p-6 text-white shadow-2xl">
            {/* Dashboard Header */}
            <div className="flex items-center justify-between border-b border-white/15 pb-4 text-[10px] font-extrabold uppercase tracking-widest">
              <span className="flex items-center gap-2">
                <TrendingUp className="size-4 text-[var(--gold)]" />
                Rendimiento General de Agencia
              </span>
              <span className="text-[var(--gold)]">Últimos 30 Días</span>
            </div>

            {/* Top Stat Cards */}
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <span className="text-[10px] text-white/50 uppercase tracking-wider block">Comisiones</span>
                <b className="mt-2 block font-serif text-3xl font-bold text-white">$84.6k</b>
                <span className="mt-1 inline-block text-[10px] font-bold text-emerald-400">↗ 12.8%</span>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <span className="text-[10px] text-white/50 uppercase tracking-wider block">Conversión</span>
                <b className="mt-2 block font-serif text-3xl font-bold text-white">28.4%</b>
                <span className="mt-1 inline-block text-[10px] font-bold text-emerald-400">↗ 6.2%</span>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <span className="text-[10px] text-white/50 uppercase tracking-wider block">Pipeline Activo</span>
                <b className="mt-2 block font-serif text-3xl font-bold text-white">$1.2m</b>
                <span className="mt-1 inline-block text-[10px] font-bold text-[var(--gold)]">En negociación</span>
              </div>
            </div>

            {/* Visual Bar Graph */}
            <div className="mt-6 flex h-28 items-end gap-2 border-b border-l border-white/20 px-2 pb-0">
              {[28, 45, 38, 64, 56, 77, 70, 95].map((height, idx) => (
                <div
                  key={idx}
                  style={{ height: `${height}%` }}
                  className="flex-1 rounded-t bg-[var(--gold)] opacity-80 hover:opacity-100 transition-opacity"
                />
              ))}
            </div>

            {/* Bottom Leaderboard */}
            <div className="mt-6 grid gap-4 border-t border-white/10 pt-4 sm:grid-cols-[1.2fr_0.8fr]">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-widest text-white/40 mb-3 flex items-center gap-1.5">
                  <Award className="size-3.5 text-[var(--gold)]" />
                  Top Agentes del Mes
                </p>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between items-center bg-white/5 px-3 py-1.5 rounded-lg">
                    <span className="text-white/80">Lucía M. / Z. Norte</span>
                    <b className="text-[var(--gold)] font-bold">12 cierres</b>
                  </div>
                  <div className="flex justify-between items-center bg-white/5 px-3 py-1.5 rounded-lg">
                    <span className="text-white/80">Diego R. / Z. Centro</span>
                    <b className="text-[var(--gold)] font-bold">9 cierres</b>
                  </div>
                  <div className="flex justify-between items-center bg-white/5 px-3 py-1.5 rounded-lg">
                    <span className="text-white/80">Emilia C. / Z. Sur</span>
                    <b className="text-[var(--gold)] font-bold">7 cierres</b>
                  </div>
                </div>
              </div>

              <div className="border-t sm:border-t-0 sm:border-l border-white/10 sm:pl-4 pt-4 sm:pt-0">
                <p className="text-[10px] font-extrabold uppercase tracking-widest text-white/40 mb-1 flex items-center gap-1.5">
                  <DollarSign className="size-3.5 text-[var(--gold)]" />
                  Proyección
                </p>
                <strong className="block font-serif text-3xl font-bold text-white">$2.4m</strong>
                <span className="text-[10px] text-white/50">Pipeline ponderado del trimestre</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
