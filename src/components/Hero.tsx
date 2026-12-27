'use client';

import React from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, Zap, Code2, MessageCircle } from 'lucide-react';
import { CONTACT_INFO, getWhatsAppUrl } from '@/constants/contact';

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-16 pb-24 md:pt-24 md:pb-32 isolate border-b border-surface-border/60">
      {/* Full-bleed Architectural Glass Background Wallpaper */}
      <div className="absolute inset-0 -z-20 pointer-events-none select-none">
        <img
          src="/img/hero-wallpaper.jpg"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center opacity-55"
        />
      </div>

      {/* Directional Navy Overlay for Effortless Readability & Seamless Bottom Blend */}
      <div
        className="absolute inset-0 -z-10 pointer-events-none"
        style={{
          background:
            'linear-gradient(105deg, rgba(6, 17, 38, 0.88) 0%, rgba(11, 34, 73, 0.68) 52%, rgba(11, 34, 73, 0.42) 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-32 -z-10 pointer-events-none"
        style={{
          background: 'linear-gradient(to top, #0B2249 0%, rgba(11, 34, 73, 0) 100%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          
          {/* Left Column: Value Proposition & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Eyebrow Label */}
            <p className="text-xs font-semibold text-brand-300 tracking-[0.14em] uppercase mb-5">
              Menerima Proyek Baru &mdash; Konsultasi Dibuka
            </p>

            {/* Main Editorial Headline */}
            <h1 className="text-3xl/[1.3] sm:text-4xl/[1.28] lg:text-[44px]/[1.28] font-bold text-white mb-7 font-heading">
              Solusi Pembuatan{' '}
              <span className="text-brand-300">Website &amp; Project IT</span>{' '}
              yang Presisi &amp; Skalabel.
            </h1>

            {/* Sub-headline */}
            <p className="text-base sm:text-[17px] text-brand-200/85 font-normal leading-[1.8] mb-10 max-w-xl">
              Tingkatkan kredibilitas bisnis Anda dengan website company profile modern dan custom web application berbasis Next.js. Dibangun rapi, aman, dan fokus pada hasil nyata.
            </p>

            {/* Dual CTA Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-12">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl text-sm sm:text-base font-semibold text-brand-950 bg-white hover:bg-brand-50 transition-all duration-200 shadow-elevated hover:-translate-y-0.5 active:translate-y-0 text-center"
              >
                <MessageCircle className="w-5 h-5 text-emerald-600" />
                <span>Mulai Proyek via WhatsApp</span>
                <ArrowRight className="w-4 h-4 text-slate-800" />
              </a>

              <a
                href="#portofolio"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-sm sm:text-base font-medium text-brand-100 bg-surface-card hover:bg-surface-cardHover border border-surface-border transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 text-center"
              >
                <span>Lihat Portofolio</span>
              </a>
            </div>

            {/* Trust Highlights Checklist */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-4 gap-x-6 w-full pt-8 border-t border-surface-border/80">
              <div className="flex items-center gap-2.5">
                <Zap className="w-4 h-4 text-brand-300 shrink-0" />
                <span className="text-xs font-medium text-brand-100/90">Akses Cepat</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Code2 className="w-4 h-4 text-brand-300 shrink-0" />
                <span className="text-xs font-medium text-brand-100/90">Kode Bersih</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-brand-300 shrink-0" />
                <span className="text-xs font-medium text-brand-100/90">Garansi 30 Hari</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-brand-300 shrink-0" />
                <span className="text-xs font-medium text-brand-100/90">100% Hak Milik</span>
              </div>
            </div>

          </div>

          {/* Right Column: Clean Architectural Summary Card */}
          <div className="lg:col-span-5 w-full">
            <div className="relative mx-auto w-full max-w-md lg:max-w-none rounded-2xl bg-surface-card/90 border border-surface-border p-7 sm:p-8 shadow-elevated">
              
              {/* Card Header */}
              <div className="flex items-center justify-between pb-5 border-b border-surface-border mb-7">
                <div className="flex items-center gap-2.5">
                  <Code2 className="w-4 h-4 text-brand-300 shrink-0" />
                  <span className="text-xs font-semibold text-brand-100 tracking-wide">
                    Standar Kualitas
                  </span>
                </div>
                <span className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-emerald-950/50 text-emerald-300 border border-emerald-500/25">
                  Siap Produksi
                </span>
              </div>

              {/* Clean Metric Pair (tanpa nested card border berlebihan) */}
              <div className="grid grid-cols-2 gap-6 pb-7 border-b border-surface-border mb-7">
                <div>
                  <p className="text-xs font-medium text-brand-300 mb-2">Skor Performa</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-white font-heading">98+</span>
                    <span className="text-xs font-medium text-emerald-400">Optimal</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">Google Lighthouse</p>
                </div>

                <div>
                  <p className="text-xs font-medium text-brand-300 mb-2">Teknologi</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-white font-heading">Next.js</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">TypeScript &amp; Modern Web</p>
                </div>
              </div>

              {/* Clean Airy Highlights List */}
              <div className="space-y-4 mb-7">
                <div className="flex items-center justify-between gap-3 py-1">
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="w-4 h-4 text-brand-300 shrink-0" />
                    <span className="text-sm text-slate-200">Proteksi Keamanan &amp; HTTPS (SSL)</span>
                  </div>
                  <span className="text-xs text-emerald-400 font-medium shrink-0">Aktif</span>
                </div>

                <div className="flex items-center justify-between gap-3 py-1">
                  <div className="flex items-center gap-3">
                    <MessageCircle className="w-4 h-4 text-brand-300 shrink-0" />
                    <span className="text-sm text-slate-200">Integrasi Langsung ke WhatsApp</span>
                  </div>
                  <span className="text-xs text-emerald-400 font-medium shrink-0">Terhubung</span>
                </div>

                <div className="flex items-center justify-between gap-3 py-1">
                  <div className="flex items-center gap-3">
                    <Zap className="w-4 h-4 text-brand-300 shrink-0" />
                    <span className="text-sm text-slate-200">Performa Ringan &amp; Akses Cepat</span>
                  </div>
                  <span className="text-xs text-emerald-400 font-medium shrink-0">Optimal</span>
                </div>
              </div>

              {/* Direct Quick Contact Footer */}
              <div className="pt-5 border-t border-surface-border flex items-center justify-between gap-4 text-xs">
                <div className="flex flex-col gap-0.5">
                  <span className="text-slate-400">Kontak Resmi</span>
                  <span className="font-medium text-white">{CONTACT_INFO.email}</span>
                </div>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-brand-300 hover:text-white transition-colors shrink-0"
                >
                  Hubungi Kami &rarr;
                </a>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
