"use client";

import { useState } from "react";
import { Building2, ArrowUpRight, Menu, X } from "lucide-react";
import { LANDING_DATA } from "@/data/landingData";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 py-3 sm:px-8 lg:px-12">
      <div className="glass-panel mx-auto max-w-[1280px] rounded-2xl px-4 py-3 sm:px-6">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#inicio" className="flex items-center gap-3 group">
            <span className="grid size-10 place-items-center rounded-xl bg-[var(--gold)] text-[var(--navy)] font-bold shadow-[0_8px_20px_rgba(212,175,55,0.25)] group-hover:scale-105 transition-transform">
              <Building2 className="size-5" />
            </span>
            <div className="flex flex-col">
              <span className="font-display text-sm font-extrabold tracking-[0.2em] text-white">
                {LANDING_DATA.brand.name}
                <span className="text-[var(--gold)]">/</span>
                <span className="text-white/80">{LANDING_DATA.brand.tagline}</span>
              </span>
              <span className="text-[9px] uppercase tracking-[0.18em] text-[var(--gold)] font-medium">
                Real Estate OS
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden items-center gap-8 text-[11px] font-bold uppercase tracking-[0.18em] text-white/75 md:flex">
            <a className="hover:text-[var(--gold)] transition-colors" href="#soluciones">
              Soluciones
            </a>
            <a className="hover:text-[var(--gold)] transition-colors" href="#producto">
              Producto
            </a>
            <a className="hover:text-[var(--gold)] transition-colors" href="#planes">
              Planes
            </a>
            <a className="hover:text-[var(--gold)] transition-colors" href="#faq">
              FAQ
            </a>
          </nav>

          {/* Action CTAs */}
          <div className="hidden items-center gap-4 md:flex">
            <a
              href="#planes"
              className="group inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2 text-[10px] font-extrabold uppercase tracking-[0.18em] text-white hover:border-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--navy)] transition-all"
            >
              <span>Ingresar</span>
              <ArrowUpRight className="size-3.5 text-[var(--gold)] group-hover:text-[var(--navy)] transition-colors" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="grid size-9 place-items-center rounded-xl border border-white/20 text-white md:hidden"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <nav className="mt-4 flex flex-col gap-4 border-t border-white/10 pt-4 text-xs font-bold uppercase tracking-[0.18em] text-white/90 md:hidden">
            <a href="#soluciones" onClick={() => setMobileMenuOpen(false)}>
              Soluciones
            </a>
            <a href="#producto" onClick={() => setMobileMenuOpen(false)}>
              Producto
            </a>
            <a href="#planes" onClick={() => setMobileMenuOpen(false)}>
              Planes
            </a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)}>
              FAQ
            </a>
            <a
              href="#planes"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--gold)] py-3 text-[var(--navy)]"
            >
              <span>Ingresar a la Plataforma</span>
              <ArrowUpRight className="size-4" />
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
