"use client";

import { Building2, ArrowUpRight, Instagram, Linkedin, Twitter } from "lucide-react";
import { LANDING_DATA } from "@/data/landingData";

export default function Footer() {
  return (
    <footer id="footer" className="bg-[var(--navy-dark)] text-white px-5 pb-10 pt-20 sm:px-8 lg:px-12">
      {/* High-Conversion Bottom CTA Banner */}
      <div className="mx-auto max-w-[1280px] rounded-[32px] border border-[var(--gold)]/50 bg-[var(--gold)] p-8 text-[var(--navy)] sm:p-12 lg:flex lg:items-center lg:justify-between shadow-2xl">
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-[0.28em] text-[var(--navy)]/70">
            TU PRÓXIMO PASO HACIA LA ESCALA
          </p>
          <h2 className="font-serif mt-3 text-3xl sm:text-5xl font-bold tracking-tight">
            ¿Listo para transformar tu agencia inmobiliaria?
          </h2>
          <p className="mt-3 max-w-xl text-xs sm:text-sm font-medium text-[var(--navy)]/80 leading-relaxed">
            Más control para tu equipo comercial. Más velocidad y confianza para tus compradores e inversores.
          </p>
        </div>

        <a
          href="#inicio"
          className="group mt-8 lg:mt-0 inline-flex items-center gap-3 rounded-full bg-[var(--navy)] px-8 py-4 text-xs font-extrabold uppercase tracking-[0.18em] text-white shadow-xl hover:bg-[var(--navy-soft)] transition-all shrink-0"
        >
          <span>Crear mi Agencia</span>
          <ArrowUpRight className="size-4 text-[var(--gold)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </a>
      </div>

      {/* Footer Links & Navigation */}
      <div className="mx-auto mt-20 grid max-w-[1280px] gap-10 border-b border-white/10 pb-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        
        {/* Column 1: Brand Info */}
        <div>
          <a href="#inicio" className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-xl bg-[var(--gold)] text-[var(--navy)] font-bold">
              <Building2 className="size-5" />
            </span>
            <span className="font-display text-sm font-extrabold tracking-[0.2em] text-white">
              {LANDING_DATA.brand.name}
              <span className="text-[var(--gold)]">/</span>
              <span className="text-white/80">{LANDING_DATA.brand.tagline}</span>
            </span>
          </a>
          <p className="mt-4 max-w-xs text-xs leading-relaxed text-white/50">
            La infraestructura digital para agencias inmobiliarias que venden ciudad y gestionan patrimonio con ambición.
          </p>
        </div>

        {/* Column 2: Producto */}
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[var(--gold)]">
            Producto
          </p>
          <ul className="mt-4 space-y-2 text-xs text-white/60">
            <li><a href="#soluciones" className="hover:text-[var(--gold)] transition-colors">Soluciones Core</a></li>
            <li><a href="#producto" className="hover:text-[var(--gold)] transition-colors">Bento Grid & CRM</a></li>
            <li><a href="#planes" className="hover:text-[var(--gold)] transition-colors">Planes y Precios</a></li>
          </ul>
        </div>

        {/* Column 3: Compañía */}
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[var(--gold)]">
            Compañía
          </p>
          <ul className="mt-4 space-y-2 text-xs text-white/60">
            <li><a href="#producto" className="hover:text-[var(--gold)] transition-colors">Casos de Éxito</a></li>
            <li><a href="#faq" className="hover:text-[var(--gold)] transition-colors">Centro de Ayuda</a></li>
            <li><a href="#footer" className="hover:text-[var(--gold)] transition-colors">Contacto</a></li>
          </ul>
        </div>

        {/* Column 4: Redes & Social */}
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[var(--gold)]">
            Síguenos
          </p>
          <div className="mt-4 flex gap-3 text-white/70">
            <a
              href="#footer"
              className="grid size-10 place-items-center rounded-xl border border-white/15 hover:border-[var(--gold)] hover:text-[var(--gold)] transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="size-4" />
            </a>
            <a
              href="#footer"
              className="grid size-10 place-items-center rounded-xl border border-white/15 hover:border-[var(--gold)] hover:text-[var(--gold)] transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="size-4" />
            </a>
            <a
              href="#footer"
              className="grid size-10 place-items-center rounded-xl border border-white/15 hover:border-[var(--gold)] hover:text-[var(--gold)] transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="size-4" />
            </a>
          </div>
        </div>

      </div>

      {/* Copyright Bar */}
      <div className="mx-auto flex max-w-[1280px] flex-col gap-4 pt-8 text-[10px] uppercase tracking-wider text-white/40 sm:flex-row sm:items-center sm:justify-between">
        <span>© 2026 RootGest Cloud Systems. Todos los derechos reservados.</span>
        <div className="flex gap-6">
          <a href="#footer" className="hover:text-white transition-colors">Privacidad</a>
          <a href="#footer" className="hover:text-white transition-colors">Términos</a>
          <a href="#footer" className="hover:text-white transition-colors">Seguridad Enterprise</a>
        </div>
      </div>
    </footer>
  );
}
