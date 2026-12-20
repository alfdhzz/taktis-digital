'use client';

import React from 'react';
import { SERVICES } from '@/data/site-content';
import { getWhatsAppUrl } from '@/constants/contact';
import { Globe, Cpu, Wrench, CheckCircle2, ArrowRight } from 'lucide-react';

const ICON_MAP = {
  'company-profile': Globe,
  'custom-web-app': Cpu,
  'it-project-solutions': Wrench,
};

export default function Services() {
  return (
    <section id="layanan" className="py-24 md:py-32 bg-surface-dark/70 border-y border-surface-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="max-w-2xl mb-16 md:mb-20">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-300 mb-3.5">
            Layanan Utama
          </p>
          <h2 className="text-2xl/[1.32] sm:text-3xl/[1.3] lg:text-[36px]/[1.28] font-bold text-white mb-5 font-heading">
            Solusi Rekayasa Web yang Disesuaikan dengan Skala Bisnis Anda.
          </h2>
          <p className="text-base text-brand-200/80 leading-[1.75]">
            Dari website company profile yang elegan hingga sistem operasional internal yang kompleks, kami membangun perangkat lunak yang rapi, cepat, dan mudah dikelola.
          </p>
        </div>

        {/* Services Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-9">
          {SERVICES.map((service) => {
            const IconComponent = ICON_MAP[service.id as keyof typeof ICON_MAP] || Globe;
            return (
              <div
                key={service.id}
                className={`flex flex-col justify-between rounded-2xl p-8 transition-all duration-200 border ${
                  service.popular
                    ? 'border-brand-400/70 bg-gradient-to-b from-surface-card to-surface-dark shadow-elevated relative'
                    : 'border-surface-border bg-surface-card shadow-subtle hover:border-brand-400/50 hover:bg-surface-cardHover hover:-translate-y-1'
                }`}
              >
                {service.popular && (
                  <div className="absolute -top-3 right-7 bg-brand-400 text-brand-950 text-[11px] font-semibold px-3 py-0.5 rounded-full tracking-wide shadow-sm">
                    Paling Diminati
                  </div>
                )}

                <div>
                  {/* Service Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-surface-dark text-white flex items-center justify-center border border-surface-border">
                      <IconComponent className="w-5 h-5 text-brand-300" />
                    </div>
                    <span className="text-xs font-medium px-3 py-1 rounded-md bg-surface-dark/80 text-brand-200 border border-surface-border">
                      {service.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3.5 font-heading leading-snug">
                    {service.title}
                  </h3>

                  <p className="text-sm text-brand-200/80 leading-[1.7] mb-7">
                    {service.description}
                  </p>

                  {/* Deliverables Checklist */}
                  <div className="pt-6 border-t border-surface-border">
                    <h4 className="text-xs font-semibold uppercase tracking-[0.1em] text-brand-300 mb-4">
                      Cakupan Kerja
                    </h4>
                    <ul className="space-y-3">
                      {service.deliverables.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm text-slate-200">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Service Card CTA */}
                <div className="mt-8 pt-5 border-t border-surface-border">
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center justify-center gap-2 w-full py-3 px-4 rounded-lg text-sm font-semibold transition-all duration-150 ${
                      service.popular
                        ? 'bg-white hover:bg-brand-50 text-brand-950 shadow-subtle'
                        : 'bg-surface-dark hover:bg-white hover:text-brand-950 text-white border border-surface-border'
                    }`}
                  >
                    <span>Konsultasikan Layanan Ini</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
