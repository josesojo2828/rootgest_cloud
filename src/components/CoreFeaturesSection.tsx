"use client";

import { ShieldCheck, Users, Globe } from "lucide-react";
import { LANDING_DATA } from "@/data/landingData";

export default function CoreFeaturesSection() {
  const icons = {
    ShieldCheck,
    Users,
    Globe,
  };

  return (
    <section id="soluciones" className="bg-[var(--navy-dark)] text-white border-b border-white/10 pt-28 pb-20">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr_1fr_1fr] items-stretch">
          
          {/* Header Card */}
          <div className="border-b lg:border-b-0 lg:border-r border-white/15 pb-8 lg:pb-0 lg:pr-8 flex flex-col justify-between">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-[0.26em] text-[var(--gold)]">
                LA BASE / CORE SAAS
              </span>
              <h2 className="font-serif mt-4 text-3xl sm:text-4xl font-bold leading-tight">
                Tu marca, tus reglas, tu espacio.
              </h2>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-white/60">
              Arquitectura multi-tenant pensada para proteger tus activos y escalar la operación de tu agencia sin límites.
            </p>
          </div>

          {/* Feature 1 */}
          {LANDING_DATA.coreFeatures.map((feat) => {
            const IconComponent = icons[feat.icon as keyof typeof icons] || ShieldCheck;
            return (
              <div
                key={feat.id}
                className="border-b lg:border-b-0 lg:border-r border-white/15 pb-8 lg:pb-0 lg:pr-8 last:border-none flex flex-col justify-between group hover:translate-y-[-2px] transition-transform"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-[var(--gold)]">
                    <span>{feat.number}</span>
                    <IconComponent className="size-5 text-[var(--gold)] group-hover:scale-110 transition-transform" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-white">{feat.title}</h3>
                  <p className="mt-3 text-xs leading-relaxed text-white/65 font-normal">
                    {feat.description}
                  </p>
                </div>
                <div className="mt-6 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[var(--gold)] flex items-center gap-1">
                  <span>Módulo Activo</span>
                  <span>→</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
