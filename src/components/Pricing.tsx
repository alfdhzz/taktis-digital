'use client';

import React, { useState } from 'react';
import {
  CheckCircle2,
  ArrowRight,
  Sparkles,
  CreditCard,
  FolderCheck,
  FileDown,
  Loader2,
  Clock,
} from 'lucide-react';

const PRICELIST_PDF_PATH = '/dokumen/Daftar-Harga-Taktis-Digital.pdf';
const PRICELIST_PDF_FILENAME = 'Daftar-Harga-Taktis-Digital.pdf';

interface PricingCard {
  id: string;
  name: string;
  badge?: string;
  popular?: boolean;
  subtitle: string;
  price: string;
  priceNote?: string;
  estimatedTime: string;
  features: string[];
  ctaLabel: string;
  waLink: string;
}

const WEBSITE_PRICING_PLANS: PricingCard[] = [
  {
    id: 'starter',
    name: 'Paket Starter — Landing Page',
    subtitle: 'Cocok untuk UMKM, promosi produk, atau profil usaha baru.',
    price: 'Mulai Rp750.000',
    estimatedTime: '3–5 Hari Kerja',
    features: [
      '1 Halaman website lengkap & rapi di layar HP maupun laptop',
      'Gratis domain (.my.id / .com) & server aktif 1 tahun',
      'Tombol langsung terhubung ke WhatsApp & Instagram',
      'Loading cepat & ringan diakses',
      'Selesai dalam 3–5 hari kerja + 2x revisi',
    ],
    ctaLabel: 'Pilih Paket Starter',
    waLink:
      'https://wa.me/6287804054071?text=Halo%20Taktis%20Digital%2C%20saya%20tertarik%20dengan%20Paket%20Starter%20(Landing%20Page)%20untuk%20bisnis%20saya.',
  },
  {
    id: 'business',
    name: 'Paket Business — Company Profile',
    badge: 'Paling Diminati',
    popular: true,
    subtitle: 'Cocok untuk perusahaan, instansi, klinik, atau jasa profesional.',
    price: 'Mulai Rp2.000.000',
    estimatedTime: '7–14 Hari Kerja',
    features: [
      'Hingga 6 halaman (Beranda, Tentang, Layanan, Galeri/Portofolio, Kontak)',
      'Gratis domain (.com / .id) & sertifikat keamanan SSL (HTTPS)',
      'Halaman Admin untuk ubah teks & foto secara mandiri',
      'Terdaftar di pencarian Google (SEO Dasar) + Google Maps',
      'Selesai dalam 7–14 hari kerja + 3x revisi',
    ],
    ctaLabel: 'Pilih Paket Business',
    waLink:
      'https://wa.me/6287804054071?text=Halo%20Taktis%20Digital%2C%20saya%20tertarik%20dengan%20Paket%20Business%20(Company%20Profile).%20Boleh%20konsultasi%20detailnya%3F',
  },
  {
    id: 'custom',
    name: 'Paket Custom — Web App & Project IT',
    subtitle: 'Cocok untuk sistem operasional bisnis (Kasir, Inventaris, Keuangan, Booking).',
    price: 'Mulai Rp5.000.000',
    estimatedTime: '3–6 Minggu (Sesuai Fitur)',
    features: [
      'Fitur & alur kerja dirancang khusus sesuai kebutuhan bisnis',
      'Sistem login bertingkat (Owner, Admin, Staf)',
      'Database aman & laporan otomatis',
      'Garansi maintenance & dukungan teknis 1–3 bulan',
    ],
    ctaLabel: 'Konsultasi Sistem via WA',
    waLink:
      'https://wa.me/6287804054071?text=Halo%20Taktis%20Digital%2C%20saya%20ingin%20diskusi%20pembuatan%20Paket%20Custom%20(Web%20App%20%2F%20Project%20IT).',
  },
];

const MEDSOS_BUNDLING_PLANS: PricingCard[] = [
  {
    id: 'medsos-only',
    name: 'Kelola Medsos Saja',
    subtitle: 'Cocok untuk bisnis yang ingin tampilan Instagram/TikTok rapi dan aktif tanpa ribet.',
    price: 'Rp500.000 / bulan',
    estimatedTime: '2–3 Hari Kerja (Rutin 30 Hari)',
    features: [
      '8–10 konten Feed per bulan (Instagram / TikTok)',
      'Desain grafis rapi selaras identitas brand',
      'Penulisan caption menarik & riset hashtag',
      'Penjadwalan upload konten secara rutin',
      'Bahan foto/video mentah dikirim dari klien',
    ],
    ctaLabel: 'Pilih Kelola Medsos',
    waLink:
      'https://wa.me/6287804054071?text=Halo%20Taktis%20Digital%2C%20saya%20tertarik%20dengan%20paket%20Kelola%20Medsos%20Saja%20(Rp500rb%2Fbulan).',
  },
  {
    id: 'bundling-umkm',
    name: 'Bundling UMKM (Website + Medsos)',
    badge: 'Hemat UMKM',
    popular: true,
    subtitle: 'Cocok untuk UMKM atau usaha baru yang ingin website sekaligus medsos langsung aktif.',
    price: 'Mulai Rp1.100.000',
    priceNote: '(Sudah termasuk kelola medsos bulan ke-1, lanjut Rp500rb/bln)',
    estimatedTime: '3–5 Hari Kerja + Medsos 30 Hari',
    features: [
      '1 Halaman Website Landing Page responsif',
      'Gratis domain (.my.id) & server aktif 1 tahun',
      '8 konten Feed medsos (desain + caption + posting)',
      'Tombol terhubung langsung ke WhatsApp & Medsos',
      'Selesai dalam 3–5 hari kerja + 2x revisi',
    ],
    ctaLabel: 'Pilih Bundling UMKM',
    waLink:
      'https://wa.me/6287804054071?text=Halo%20Taktis%20Digital%2C%20saya%20tertarik%20dengan%20Paket%20Bundling%20UMKM%20(Website%20Starter%20%2B%20Kelola%20Medsos).',
  },
  {
    id: 'bundling-bisnis',
    name: 'Bundling Bisnis (Company Profile + Medsos)',
    subtitle: 'Cocok untuk perusahaan, klinik, atau instansi yang ingin terima beres digital.',
    price: 'Mulai Rp2.300.000',
    priceNote: '(Sudah termasuk kelola medsos bulan ke-1, lanjut Rp600rb/bln)',
    estimatedTime: '7–14 Hari Kerja + Medsos 30 Hari',
    features: [
      'Website Company Profile lengkap (4–6 halaman)',
      'Gratis domain (.com) & keamanan SSL 1 tahun',
      '8–10 konten Feed medsos (desain + caption + posting)',
      'Termasuk update ringan & pemantauan website rutin',
      'Terdaftar di Google (SEO Dasar) + Google Maps',
    ],
    ctaLabel: 'Pilih Bundling Bisnis',
    waLink:
      'https://wa.me/6287804054071?text=Halo%20Taktis%20Digital%2C%20saya%20tertarik%20dengan%20Paket%20Bundling%20Bisnis%20(Company%20Profile%20%2B%20Kelola%20Medsos).',
  },
];

function PricingCardsGrid({ plans }: { plans: PricingCard[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
      {plans.map((plan) => (
        <div
          key={plan.id}
          className={`flex flex-col justify-between rounded-2xl p-7 transition-all duration-200 ${
            plan.popular
              ? 'relative bg-gradient-to-b from-surface-card to-surface-dark border-2 border-brand-400 shadow-elevated md:-translate-y-2'
              : 'bg-surface-card border border-surface-border shadow-subtle hover:border-brand-400/50 hover:bg-surface-cardHover hover:-translate-y-1'
          }`}
        >
          {plan.popular && plan.badge && (
            <div className="absolute -top-3.5 right-6 bg-brand-400 text-brand-950 text-xs font-extrabold px-3.5 py-1 rounded-full uppercase tracking-wider shadow-sm flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{plan.badge}</span>
            </div>
          )}

          <div>
            {/* Plan Title & Subtitle */}
            <h3 className="text-xl font-bold text-white mb-2 font-heading leading-snug">
              {plan.name}
            </h3>
            <p className="text-xs text-brand-200/80 leading-relaxed mb-6 min-h-[36px]">
              {plan.subtitle}
            </p>

            {/* Price Display */}
            <div className="p-4 rounded-xl bg-surface-dark border border-surface-border mb-6">
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                Estimasi Investasi
              </span>
              <span className="block text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
                {plan.price}
              </span>
              {plan.priceNote && (
                <span className="block text-[11px] text-brand-200/85 mt-1.5 leading-snug">
                  {plan.priceNote}
                </span>
              )}
              <div className="mt-3 pt-2.5 border-t border-surface-border flex items-center gap-2 text-xs">
                <Clock className="w-3.5 h-3.5 text-brand-300 shrink-0" />
                <span className="text-slate-300 leading-snug">
                  Estimasi: <strong className="text-white font-semibold">{plan.estimatedTime}</strong>
                </span>
              </div>
            </div>

            {/* Features List */}
            <div className="pt-2 mb-8">
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-brand-300 mb-3.5">
                Fasilitas & Fitur:
              </h4>
              <ul className="space-y-3">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span className="leading-snug">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* CTA Button */}
          <div className="pt-4 border-t border-surface-border">
            <a
              href={plan.waLink}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center justify-center gap-2 w-full py-3.5 px-4 rounded-xl text-sm font-bold transition-all duration-150 ${
                plan.popular
                  ? 'bg-white hover:bg-brand-50 text-brand-950 shadow-subtle hover:-translate-y-0.5 active:translate-y-0'
                  : 'bg-surface-dark hover:bg-white hover:text-brand-950 text-white border border-surface-border'
              }`}
            >
              <span>{plan.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Pricing() {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownloadPdf = async (e: React.MouseEvent<HTMLAnchorElement>) => {
    const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
    const isIOS =
      /iPad|iPhone|iPod/.test(ua) ||
      (typeof navigator !== 'undefined' && navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

    if (isIOS) {
      return;
    }

    e.preventDefault();
    if (isDownloading) return;

    try {
      setIsDownloading(true);
      const response = await fetch(PRICELIST_PDF_PATH, { cache: 'no-cache' });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const rawBlob = await response.blob();
      const pdfBlob = new Blob([rawBlob], { type: 'application/pdf' });
      const blobUrl = window.URL.createObjectURL(pdfBlob);

      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = PRICELIST_PDF_FILENAME;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      window.setTimeout(() => {
        window.URL.revokeObjectURL(blobUrl);
      }, 10000);
    } catch {
      window.open(PRICELIST_PDF_PATH, '_blank', 'noopener,noreferrer');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <section id="paket-harga" className="py-20 md:py-28 bg-surface-bg border-b border-surface-border scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header (Bagian 1: Paket Pembuatan Website) */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-surface-card border border-surface-border text-brand-300 text-xs font-semibold uppercase tracking-wider mb-3">
              Pilihan Investasi
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4 font-heading">
              Paket Harga Transparan Sesuai Kebutuhan Bisnis Anda.
            </h2>
            <p className="text-base sm:text-lg text-brand-200/90 leading-relaxed">
              Investasi pasti tanpa biaya tersembunyi. Dapatkan website berkecepatan tinggi, tampilan human-crafted berstandar profesional, dan dukungan teknis terpercaya.
            </p>
          </div>

          <div className="shrink-0">
            <a
              href={PRICELIST_PDF_PATH}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleDownloadPdf}
              className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-5 py-3.5 rounded-xl bg-surface-card hover:bg-surface-cardHover text-white border border-brand-400/40 hover:border-brand-300 text-sm font-bold shadow-subtle transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 group"
            >
              {isDownloading ? (
                <Loader2 className="w-4 h-4 text-brand-300 animate-spin shrink-0" />
              ) : (
                <FileDown className="w-4 h-4 text-brand-300 group-hover:text-white transition-colors shrink-0" />
              )}
              <span>{isDownloading ? 'Mengunduh PDF...' : 'Download Daftar Harga (PDF)'}</span>
            </a>
          </div>
        </div>

        {/* Bagian 1: 3 Kartu Paket Pembuatan Website */}
        <PricingCardsGrid plans={WEBSITE_PRICING_PLANS} />

        {/* Bagian 2: Sub-section Paket Pengelolaan Medsos & Bundling Hemat */}
        <div className="mt-20 pt-16 border-t border-surface-border">
          <div className="max-w-3xl mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-surface-card border border-surface-border text-brand-300 text-xs font-semibold uppercase tracking-wider mb-3">
              Sosial Media & Paket Hemat
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-3 font-heading">
              Paket Pengelolaan Medsos & Bundling Hemat
            </h3>
            <p className="text-sm sm:text-base text-brand-200/90 leading-relaxed">
              Solusi praktis terima beres untuk menjaga kehadiran digital bisnis Anda tetap aktif, konsisten, dan selaras antara website resmi dengan media sosial.
            </p>
          </div>

          <PricingCardsGrid plans={MEDSOS_BUNDLING_PLANS} />
        </div>

        {/* Bagian 3: Catatan Transparan di Bawah Kartu Paket */}
        <div className="mt-14 p-6 sm:p-7 rounded-2xl bg-surface-card border border-surface-border shadow-subtle">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Sistem Pembayaran */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-surface-dark border border-surface-border text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                <CreditCard className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white mb-1 font-heading">
                  Sistem Pembayaran
                </h4>
                <p className="text-xs text-brand-200/90 leading-relaxed">
                  DP 50% di awal pengerjaan, pelunasan 50% setelah website selesai dan siap online (untuk paket kelola medsos bulanan dibayar di awal periode).
                </p>
              </div>
            </div>

            {/* Bahan dari Klien */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-surface-dark border border-surface-border text-brand-300 flex items-center justify-center shrink-0 mt-0.5">
                <FolderCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white mb-1 font-heading">
                  Bahan dari Klien
                </h4>
                <p className="text-xs text-brand-200/90 leading-relaxed">
                  Cukup siapkan logo, profil singkat usaha, dan foto/video mentah produk atau kegiatan (teks dan desain akan kami rapikan).
                </p>
              </div>
            </div>

          </div>

          {/* Bar Unduh Dokumen Katalog PDF */}
          <div className="mt-6 pt-5 border-t border-surface-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-brand-200/90">
              Butuh dokumen penawaran resmi lengkap untuk dibagikan ke rekan bisnis atau diskusi tim internal?
            </p>
            <a
              href={PRICELIST_PDF_PATH}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleDownloadPdf}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-surface-dark hover:bg-white text-brand-200 hover:text-brand-950 border border-surface-border text-xs font-bold transition-all duration-150 shrink-0"
            >
              {isDownloading ? (
                <Loader2 className="w-4 h-4 animate-spin shrink-0" />
              ) : (
                <FileDown className="w-4 h-4 shrink-0" />
              )}
              <span>{isDownloading ? 'Mengunduh PDF...' : 'Unduh Katalog Harga (.PDF)'}</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
