'use client';

import React, { useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize2, ShieldCheck, Layers, Zap } from 'lucide-react';

export default function ExplainerVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  const handleFullscreen = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.requestFullscreen) {
      v.requestFullscreen().catch(() => {});
    }
  };

  return (
    <section
      id="sekilas-taktis"
      className="py-20 md:py-28 bg-surface-dark/60 border-b border-surface-border scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-12 md:mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-300 mb-3">
            Sekilas Tentang Kami
          </p>
          <h2 className="text-2xl/[1.32] sm:text-3xl/[1.3] lg:text-[36px]/[1.28] font-bold text-white mb-4 font-heading">
            Kenali Layanan &amp; Alur Kerja Kami dalam 16 Detik.
          </h2>
          <p className="text-base text-brand-200/80 leading-[1.75]">
            Ringkasan singkat mengenai pilihan paket UMKM &amp; Perusahaan (PT), standar kualitas website, hingga cara mulai proyek bersama Taktis Digital.
          </p>
        </div>

        {/* Clean 16:9 Video Frame */}
        <div className="relative rounded-2xl overflow-hidden border border-surface-border bg-brand-950 shadow-elevated group">
          <video
            ref={videoRef}
            className="w-full aspect-video block object-cover cursor-pointer"
            src="/video/taktis-digital-explainer.mp4"
            poster="/video/taktis-digital-explainer-poster.png"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            onClick={togglePlay}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
          />

          {/* Clean Bottom Control Bar */}
          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-gradient-to-t from-brand-950/85 via-brand-950/35 to-transparent flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Jeda video' : 'Putar video'}
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/95 hover:bg-white text-brand-950 shadow-subtle transition-all duration-150"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
              </button>

              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? 'Aktifkan suara' : 'Bisukan suara'}
                className="inline-flex items-center gap-2 px-3.5 h-10 rounded-xl bg-brand-950/80 hover:bg-brand-900 text-white border border-white/15 text-xs font-semibold backdrop-blur-sm transition-all duration-150"
              >
                {isMuted ? <VolumeX className="w-4 h-4 text-brand-300" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
                <span className="hidden sm:inline">{isMuted ? 'Aktifkan Suara' : 'Suara Aktif'}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleFullscreen}
              aria-label="Tampilan layar penuh"
              className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-brand-950/80 hover:bg-brand-900 text-white border border-white/15 backdrop-blur-sm transition-all duration-150"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 3 Calm Summary Points Below Video */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-start gap-3.5 p-5 rounded-xl bg-surface-card border border-surface-border">
            <Layers className="w-5 h-5 text-brand-300 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-bold text-white font-heading mb-1">Khusus UMKM &amp; PT</h3>
              <p className="text-xs text-brand-200/80 leading-relaxed">
                Tersedia paket ekonomis mulai Rp300rb untuk UMKM hingga Company Profile &amp; Custom Web App untuk PT.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 p-5 rounded-xl bg-surface-card border border-surface-border">
            <Zap className="w-5 h-5 text-brand-300 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-bold text-white font-heading mb-1">Cepat &amp; Rapi di HP</h3>
              <p className="text-xs text-brand-200/80 leading-relaxed">
                Dibangun dengan teknologi web modern yang ringan diakses dan langsung terhubung ke WhatsApp bisnis Anda.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 p-5 rounded-xl bg-surface-card border border-surface-border">
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-bold text-white font-heading mb-1">DP 50% &amp; 100% Hak Milik</h3>
              <p className="text-xs text-brand-200/80 leading-relaxed">
                Pembayaran aman bertahap, dilengkapi keamanan HTTPS (SSL), dan garansi dukungan teknis pasca-tayang.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
