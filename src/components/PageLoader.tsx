'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { CONTACT_INFO } from '@/constants/contact';

export default function PageLoader() {
  const [isExiting, setIsExiting] = useState(false);
  const [isUnmounted, setIsUnmounted] = useState(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const exitTimer = window.setTimeout(() => {
      setIsExiting(true);
      document.body.style.overflow = previousOverflow;
    }, 1300);

    const unmountTimer = window.setTimeout(() => {
      setIsUnmounted(true);
    }, 1800);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(unmountTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  if (isUnmounted) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Memuat ${CONTACT_INFO.brandName}`}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#081730] isolate transition-all duration-500 ease-out ${
        isExiting
          ? 'opacity-0 scale-[1.02] pointer-events-none'
          : 'opacity-100 scale-100 taktis-loader-failsafe'
      }`}
    >
      {/* Ambient Radial Glow (murni CSS radial-gradient, 100% aman di iOS Safari WebKit) */}
      <div
        className="absolute w-[420px] h-[420px] rounded-full pointer-events-none -z-10"
        style={{
          background:
            'radial-gradient(circle, rgba(89, 133, 189, 0.24) 0%, rgba(19, 60, 111, 0.10) 45%, rgba(8, 23, 48, 0) 72%)',
        }}
      />

      {/* Subtle Dot Grid Pattern */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.14] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#8EB5E0 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="flex flex-col items-center px-6 text-center">
        {/* Logo Container with Precision Spinner Ring */}
        <div className="relative flex items-center justify-center w-24 h-24 mb-6 animate-taktis-logo">
          {/* Outer Subtle Track */}
          <div className="absolute inset-0 rounded-3xl border border-brand-400/20" />
          {/* Animated Rotating Accent Ring */}
          <div className="absolute -inset-1.5 rounded-[28px] border-2 border-transparent border-t-brand-300 border-r-brand-400/50 animate-taktis-ring" />

          {/* Brand Logo */}
          <div className="relative w-[72px] h-[72px] rounded-2xl overflow-hidden bg-white border border-brand-300/40 shadow-elevated">
            <Image
              src="/img/logo-taktis/logo-taktis.png"
              alt={`Logo ${CONTACT_INFO.brandName}`}
              fill
              sizes="72px"
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Website Brand Name & Tagline */}
        <div className="animate-taktis-text">
          <p className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-1.5">
            {CONTACT_INFO.brandName}
          </p>
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-brand-300/90 mb-7">
            Website &amp; IT Engineering Solutions
          </p>

          {/* Sleek Loading Progress Bar */}
          <div className="w-48 sm:w-56 h-1.5 mx-auto rounded-full bg-surface-card border border-surface-border overflow-hidden">
            <div className="h-full w-full rounded-full bg-gradient-to-r from-brand-500 via-brand-300 to-white animate-taktis-progress" />
          </div>
        </div>
      </div>
    </div>
  );
}
