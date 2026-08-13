"use client";

import { useState } from "react";
import { Search, MapPin, Building, DollarSign, ArrowUpRight, Sparkles, Users, Building2 } from "lucide-react";
import { LANDING_DATA } from "@/data/landingData";

export default function HeroSection() {
  const [activeTab, setActiveTab] = useState<"Comprar" | "Alquilar" | "Vender">("Comprar");
  const [location, setLocation] = useState("");
  const [propertyType, setPropertyType] = useState(LANDING_DATA.propertyTypes[0].value);
  const [budget, setBudget] = useState(LANDING_DATA.budgets[0].value);
  const [searchStatus, setSearchStatus] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchStatus(`Buscando propiedades para ${activeTab.toLowerCase()} en ${location || "todas las zonas"}…`);
  };

  return (
    <section id="inicio" className="relative min-h-[820px] overflow-hidden bg-[var(--navy)] text-white pt-24 pb-32">
      {/* Background Image & Shading */}
      <img
        src="https://images.unsplash.com/photo-1707061788890-95fc7c57573c?auto=format&fit=crop&w=1800&q=85"
        alt="Arquitectura moderna y patrimonio inmobiliario"
        className="absolute inset-0 h-full w-full object-cover opacity-30"
      />
      <div className="hero-shade absolute inset-0" />
      <div className="hero-grain absolute inset-0" />
      <div className="gh-grid-dark absolute inset-0 pointer-events-none opacity-40" />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-[100px_1fr] gap-8 items-center pt-8">
          
          {/* Vertical Architectural Sidebar (from Nexo OS design) */}
          <aside className="hidden lg:flex flex-col justify-between border-r border-white/15 pr-6 min-h-[500px]">
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--gold)]">
              <span className="grid size-6 place-items-center rounded-full border border-[var(--gold)] text-[9px]">
                R
              </span>
              <span>RootGest</span>
            </div>
            <div className="vertical-copy font-serif text-2xl text-white/80 tracking-wide">
              Tecnología para Patrimonio.
            </div>
            <div className="text-[9px] uppercase tracking-[0.22em] text-[var(--gold)] font-semibold">
              SaaS OS · 2026
            </div>
          </aside>

          {/* Hero Content */}
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto lg:mx-0 lg:text-left lg:items-start">
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--gold)]/40 bg-[var(--gold)]/10 px-4 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.26em] text-[var(--gold)] mb-6">
              <Sparkles className="size-3" />
              <span>Infraestructura Inmobiliaria de Próxima Generación</span>
            </div>

            {/* Headline */}
            <h1 className="font-serif text-5xl sm:text-7xl lg:text-[5.5rem] font-bold leading-[0.95] tracking-tight text-white">
              {LANDING_DATA.brand.heroHeadline1} <br />
              <em className="not-italic text-[var(--gold)] font-light">
                {LANDING_DATA.brand.heroHeadline2}.
              </em>
            </h1>

            {/* Subtitle */}
            <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-white/80 font-normal">
              {LANDING_DATA.brand.heroSubtitle}
            </p>

            {/* Glassmorphic Search Widget (Skyline Trust style) */}
            <div className="glass-panel relative mt-10 w-full max-w-[920px] rounded-[28px] p-2 sm:p-3 shadow-2xl">
              {/* Tab Selector */}
              <div className="flex gap-2 rounded-2xl bg-black/25 p-1 text-[11px] font-extrabold uppercase tracking-[0.18em]" role="tablist">
                {(["Comprar", "Alquilar", "Vender"] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab);
                      setSearchStatus("");
                    }}
                    className={`flex-1 rounded-xl py-3 transition-all ${
                      activeTab === tab
                        ? "bg-white text-[var(--navy)] shadow-lg"
                        : "text-white/70 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Form Controls */}
              <form onSubmit={handleSearchSubmit} className="grid gap-3 p-3 text-left sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_auto] items-end">
                {/* Location Input */}
                <label className="block rounded-2xl border border-white/15 bg-white/10 p-3.5 focus-within:border-[var(--gold)] transition-colors">
                  <span className="block text-[9px] font-bold uppercase tracking-[0.2em] text-white/60 mb-1">
                    Ubicación / Proyecto
                  </span>
                  <div className="flex items-center gap-2 text-white">
                    <MapPin className="size-4 text-[var(--gold)] shrink-0" />
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Ciudad, zona o código"
                      className="w-full bg-transparent text-xs sm:text-sm text-white placeholder-white/50 outline-none"
                    />
                  </div>
                </label>

                {/* Property Type Selector */}
                <label className="block rounded-2xl border border-white/15 bg-white/10 p-3.5 focus-within:border-[var(--gold)] transition-colors">
                  <span className="block text-[9px] font-bold uppercase tracking-[0.2em] text-white/60 mb-1">
                    Tipo de Inmueble
                  </span>
                  <div className="flex items-center gap-2 text-white">
                    <Building className="size-4 text-[var(--gold)] shrink-0" />
                    <select
                      value={propertyType}
                      onChange={(e) => setPropertyType(e.target.value)}
                      className="w-full bg-transparent text-xs sm:text-sm text-white outline-none [&>option]:bg-[var(--navy)] [&>option]:text-white"
                    >
                      {LANDING_DATA.propertyTypes.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </label>

                {/* Budget Selector */}
                <label className="block rounded-2xl border border-white/15 bg-white/10 p-3.5 focus-within:border-[var(--gold)] transition-colors">
                  <span className="block text-[9px] font-bold uppercase tracking-[0.2em] text-white/60 mb-1">
                    Presupuesto
                  </span>
                  <div className="flex items-center gap-2 text-white">
                    <DollarSign className="size-4 text-[var(--gold)] shrink-0" />
                    <select
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full bg-transparent text-xs sm:text-sm text-white outline-none [&>option]:bg-[var(--navy)] [&>option]:text-white"
                    >
                      {LANDING_DATA.budgets.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </label>

                {/* Submit Search Button */}
                <button
                  type="submit"
                  className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-[var(--gold)] px-6 py-4 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[var(--navy)] shadow-[0_10px_25px_rgba(212,175,55,0.3)] hover:bg-[var(--gold-light)] transition-all"
                >
                  <Search className="size-4" />
                  <span>Buscar Propiedad</span>
                  <ArrowUpRight className="size-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
              </form>

              {searchStatus && (
                <p className="px-4 pb-2 text-xs text-[var(--gold)] font-medium text-left animate-fade-in">
                  {searchStatus}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Navigation Floating Bar */}
      <div className="absolute bottom-0 left-1/2 grid w-[calc(100%-2.5rem)] max-w-[900px] -translate-x-1/2 translate-y-1/2 grid-cols-3 overflow-hidden rounded-2xl border border-white/20 bg-[var(--navy-soft)]/90 backdrop-blur-xl shadow-2xl z-20">
        <a
          href="#soluciones"
          className="flex items-center justify-center gap-2 border-r border-white/15 px-3 py-4 text-center text-[10px] font-extrabold uppercase tracking-[0.14em] text-white/80 hover:bg-white/10 hover:text-white transition-all"
        >
          <Users className="size-4 text-[var(--gold)]" />
          <span>Buscar Asesor</span>
        </a>
        <a
          href="#producto"
          className="flex items-center justify-center gap-2 border-r border-white/15 px-3 py-4 text-center text-[10px] font-extrabold uppercase tracking-[0.14em] text-white/80 hover:bg-white/10 hover:text-white transition-all"
        >
          <Sparkles className="size-4 text-[var(--gold)]" />
          <span>Plataforma</span>
        </a>
        <a
          href="#planes"
          className="flex items-center justify-center gap-2 px-3 py-4 text-center text-[10px] font-extrabold uppercase tracking-[0.14em] text-white/80 hover:bg-white/10 hover:text-white transition-all"
        >
          <Building2 className="size-4 text-[var(--gold)]" />
          <span>Ver Planes</span>
        </a>
      </div>
    </section>
  );
}
