'use client';

import React, { useState } from 'react';
import {
  CheckCircle2,
  ArrowRight,
  CreditCard,
  FolderCheck,
  FileDown,
  FileText,
  Loader2,
  Clock,
  Store,
  Building2,
} from 'lucide-react';

const PRICELIST_PDF_PATH = '/dokumen/Daftar-Harga-Taktis-Digital.pdf';
const PRICELIST_PDF_FILENAME = 'Daftar-Harga-Taktis-Digital.pdf';

type SegmentKey = 'umkm' | 'corporate';

interface PricingCard {
  id: string;
  name: string;
  badge?: string;
  popular?: boolean;
  isCustom?: boolean;
  subtitle: string;
  price: string;
  estimatedTime: string;
  features: string[];
  ctaLabel: string;
  waLink: string;
}

const UMKM_PRICING_PLANS: PricingCard[] = [
  {
    id: 'umkm-starter',
    name: 'UMKM Starter — Landing Page',
    subtitle: 'Cocok untuk usaha baru, kedai, jasa rumahan, atau promosi 1 produk fokus.',
    price: 'Mulai Rp300.000',
    estimatedTime: '2–3 Hari Kerja',
    features: [
      '1 Halaman website lengkap & rapi di layar HP maupun laptop',
      'Gratis domain (.my.id) & server aktif 1 tahun',
      'Tombol langsung terhubung ke WhatsApp & Instagram',
      'Loading cepat & ringan diakses dari jaringan seluler',
      'Selesai cepat 2–3 hari kerja + 1x revisi',
    ],
    ctaLabel: 'Pilih UMKM Starter',
    waLink:
      'https://wa.me/6287804054071?text=Halo%20Taktis%20Digital%2C%20saya%20tertarik%20dengan%20paket%20UMKM%20Starter%20(Landing%20Page%20-%20Rp300rb)%20untuk%20usaha%20saya.',
  },
  {
    id: 'umkm-growth',
    name: 'UMKM Growth — Katalog & Profil',
    badge: 'Paling Diminati',
    popular: true,
    subtitle: 'Cocok untuk kafe, bengkel, toko lokal, wedding/EO, atau klinik kecil.',
    price: 'Mulai Rp1.300.000',
    estimatedTime: '5–7 Hari Kerja',
    features: [
      'Hingga 4 halaman (Beranda, Tentang, Katalog/Layanan, Kontak)',
      'Gratis domain (.com) & sertifikat keamanan SSL (HTTPS)',
      'Tampilan katalog produk/menu rapi dengan tombol pesan ke WA',
      'Terdaftar di pencarian Google (SEO Dasar) + Google Maps',
      'Selesai 5–7 hari kerja + 2x revisi',
    ],
    ctaLabel: 'Pilih UMKM Growth',
    waLink:
      'https://wa.me/6287804054071?text=Halo%20Taktis%20Digital%2C%20saya%20tertarik%20dengan%20paket%20UMKM%20Growth%20(Katalog%20%26%20Profil%20-%20Rp1%2C3jt).%20Boleh%20konsultasi%3F',
  },
  {
    id: 'umkm-custom',
    name: 'UMKM Custom — Fitur Khusus',
    isCustom: true,
    subtitle: 'Cocok untuk UMKM yang butuh fitur tambahan seperti toko online, booking, atau Admin mandiri.',
    price: 'Sesuai Kebutuhan',
    estimatedTime: 'Menyesuaikan Fitur',
    features: [
      'Jumlah halaman & fitur dirancang khusus mengikuti alur usaha Anda',
      'Opsi halaman Admin mandiri untuk ubah harga, stok & foto produk',
      'Opsi keranjang belanja, hitung ongkir, atau reservasi otomatis ke WA',
      'Gratis domain (.com), SSL (HTTPS) & optimasi SEO Dasar',
      'Konsultasi fitur gratis + estimasi biaya transparan di awal',
    ],
    ctaLabel: 'Konsultasi Fitur via WA',
    waLink:
      'https://wa.me/6287804054071?text=Halo%20Taktis%20Digital%2C%20saya%20ingin%20konsultasi%20pembuatan%20website%20UMKM%20Custom%20dengan%20fitur%20khusus.',
  },
];

const CORPORATE_PRICING_PLANS: PricingCard[] = [
  {
    id: 'corporate-profile',
    name: 'Corporate — Company Profile PT',
    subtitle: 'Cocok untuk PT, CV, kontraktor, klinik, atau instansi yang butuh profil resmi.',
    price: 'Mulai Rp2.500.000',
    estimatedTime: '7–14 Hari Kerja',
    features: [
      'Hingga 6 halaman (Beranda, Tentang, Layanan, Proyek/Galeri, Kontak)',
      'Gratis domain (.com / .id) & sertifikat keamanan SSL (HTTPS)',
      'Halaman Admin mandiri untuk pembaruan berita, teks & foto',
      'Terdaftar di Google (SEO Dasar) + integrasi Google Maps kantor',
      'Termasuk 3x revisi & garansi teknis 30 hari',
    ],
    ctaLabel: 'Pilih Company Profile',
    waLink:
      'https://wa.me/6287804054071?text=Halo%20Taktis%20Digital%2C%20kami%20ingin%20konsultasi%20paket%20Corporate%20Company%20Profile%20PT%20(Mulai%20Rp2%2C5jt).',
  },
  {
    id: 'corporate-plus',
    name: 'Corporate Plus — B2B & Multi-Bahasa',
    badge: 'Rekomendasi PT',
    popular: true,
    subtitle: 'Cocok untuk perusahaan yang aktif tender, B2B, atau butuh profil ID & EN.',
    price: 'Mulai Rp4.500.000',
    estimatedTime: '10–18 Hari Kerja',
    features: [
      'Hingga 10 halaman + opsi dwibahasa (Indonesia & Inggris)',
      'Halaman Admin mandiri + formulir permintaan penawaran (RFQ)',
      'Integrasi unduh Company Profile / katalog PDF perusahaan',
      'Konfigurasi email bisnis profesional & optimasi SEO korporat',
      'Garansi pemeliharaan teknis 60 hari + 100% hak milik penuh',
    ],
    ctaLabel: 'Minta Penawaran B2B',
    waLink:
      'https://wa.me/6287804054071?text=Halo%20Taktis%20Digital%2C%20kami%20dari%20perusahaan%20ingin%20meminta%20penawaran%20paket%20Corporate%20Plus%20B2B%20(Mulai%20Rp4%2C5jt).',
  },
  {
    id: 'corporate-custom',
    name: 'Custom Web App & Sistem IT',
    isCustom: true,
    subtitle: 'Cocok untuk sistem operasional PT (Inventaris, Kasir/POS, Keuangan, Booking, ERP ringan).',
    price: 'Sesuai Kebutuhan',
    estimatedTime: 'Menyesuaikan Lingkup Proyek',
    features: [
      'Fitur & alur kerja dirancang khusus mengikuti SOP perusahaan',
      'Sistem login bertingkat (Direksi/Owner, Admin, Staf)',
      'Database aman, ekspor laporan otomatis & kontrol hak akses',
      'Tersedia Surat Penawaran Resmi (PDF) & 100% hak milik kode sumber',
      'Garansi maintenance & dukungan teknis 1–3 bulan',
    ],
    ctaLabel: 'Diskusi & Minta Penawaran',
    waLink:
      'https://wa.me/6287804054071?text=Halo%20Taktis%20Digital%2C%20kami%20ingin%20diskusi%20%26%20minta%20penawaran%20pembuatan%20Custom%20Web%20App%20%2F%20Sistem%20IT%20untuk%20perusahaan%20kami.',
  },
];

export default function Pricing() {
  const [activeSegment, setActiveSegment] = useState<SegmentKey>('umkm');
  const [isDownloading, setIsDownloading] = useState(false);

  const activePlans = activeSegment === 'umkm' ? UMKM_PRICING_PLANS : CORPORATE_PRICING_PLANS;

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
    <section id="paket-harga" className="py-24 md:py-32 bg-surface-bg border-b border-surface-border scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 md:mb-14 gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-300 mb-3.5">
              Pilihan Investasi
            </p>
            <h2 className="text-2xl/[1.32] sm:text-3xl/[1.3] lg:text-[36px]/[1.28] font-bold text-white mb-5 font-heading">
              Paket Harga Transparan Sesuai Skala Bisnis Anda.
            </h2>
            <p className="text-base text-brand-200/80 leading-[1.75]">
              Pilih kategori yang sesuai — tersedia paket praktis &amp; hemat untuk UMKM maupun solusi korporat &amp; sistem IT khusus untuk perusahaan (PT/CV).
            </p>
          </div>

          <div className="shrink-0">
            <a
              href={PRICELIST_PDF_PATH}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleDownloadPdf}
              className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-6 py-3.5 rounded-xl bg-surface-card hover:bg-surface-cardHover text-white border border-brand-400/40 hover:border-brand-300 text-sm font-semibold shadow-subtle transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0 group"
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

        {/* Segment Switcher: UMKM vs Perusahaan (PT) */}
        <div className="mb-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Kategori Paket Harga"
            className="inline-grid grid-cols-2 p-1.5 rounded-xl bg-surface-card border border-surface-border w-full sm:w-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeSegment === 'umkm'}
              onClick={() => setActiveSegment('umkm')}
              className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold transition-all duration-150 ${
                activeSegment === 'umkm'
                  ? 'bg-white text-brand-950 shadow-subtle'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Store className="w-4 h-4 shrink-0" />
              <span>Untuk UMKM</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeSegment === 'corporate'}
              onClick={() => setActiveSegment('corporate')}
              className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold transition-all duration-150 ${
                activeSegment === 'corporate'
                  ? 'bg-white text-brand-950 shadow-subtle'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Building2 className="w-4 h-4 shrink-0" />
              <span>Untuk Perusahaan (PT)</span>
            </button>
          </div>

          <p className="text-xs text-slate-400">
            {activeSegment === 'umkm'
              ? 'Menampilkan paket ekonomis & cepat jadi untuk UMKM rintisan hingga berkembang.'
              : 'Menampilkan solusi korporat, Company Profile resmi & Custom Web App untuk PT/CV.'}
          </p>
        </div>

        {/* Pricing Cards Grid (3 Columns on Desktop, 1 Column on Mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-9 items-stretch">
          {activePlans.map((plan) => (
            <div
              key={plan.id}
              className={`flex flex-col justify-between rounded-2xl p-8 transition-all duration-200 ${
                plan.popular
                  ? 'relative bg-gradient-to-b from-surface-card to-surface-dark border border-brand-400/80 shadow-elevated md:-translate-y-1.5'
                  : 'bg-surface-card border border-surface-border shadow-subtle hover:border-brand-400/50 hover:bg-surface-cardHover hover:-translate-y-1'
              }`}
            >
              {plan.popular && plan.badge && (
                <div className="absolute -top-3 right-7 bg-brand-400 text-brand-950 text-[11px] font-semibold px-3 py-0.5 rounded-full tracking-wide shadow-sm">
                  {plan.badge}
                </div>
              )}

              <div>
                {/* Plan Title & Subtitle */}
                <h3 className="text-xl font-bold text-white mb-2.5 font-heading leading-snug">
                  {plan.name}
                </h3>
                <p className="text-sm text-brand-200/80 leading-relaxed mb-7 min-h-[44px]">
                  {plan.subtitle}
                </p>

                {/* Price & Turnaround Display */}
                <div className="pb-6 mb-7 border-b border-surface-border">
                  <span className="block text-xs font-medium text-slate-400 mb-1.5">
                    {plan.isCustom ? 'Penawaran Khusus' : 'Estimasi Investasi'}
                  </span>
                  <span className="block text-2xl sm:text-[28px] font-bold text-white font-heading">
                    {plan.price}
                  </span>
                  <div className="mt-3 flex items-center gap-2 text-xs">
                    <Clock className="w-3.5 h-3.5 text-brand-300 shrink-0" />
                    <span className="text-slate-300">
                      Estimasi: <strong className="text-white font-medium">{plan.estimatedTime}</strong>
                    </span>
                  </div>
                </div>

                {/* Features List */}
                <div className="mb-9">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.1em] text-brand-300 mb-4">
                    Fasilitas &amp; Fitur
                  </h4>
                  <ul className="space-y-3.5">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                        <span className="leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* CTA Button */}
              <div className="pt-5 border-t border-surface-border">
                <a
                  href={plan.waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center justify-center gap-2 w-full py-3.5 px-4 rounded-xl text-sm font-semibold transition-all duration-150 ${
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

        {/* Catatan Transparan di Bawah Kartu Paket */}
        <div className="mt-12 p-6 sm:p-7 rounded-2xl bg-surface-card border border-surface-border shadow-subtle">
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
                  DP 50% di awal pengerjaan, pelunasan 50% setelah website selesai dan siap online. Tersedia dokumen invoice &amp; penawaran resmi untuk PT/CV.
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
                  Cukup siapkan logo, profil singkat usaha, dan foto produk/kegiatan (teks bisa kami bantu rapikan).
                </p>
              </div>
            </div>

          </div>

          {/* Bar Unduh Dokumen Katalog PDF & Penawaran Resmi PT */}
          <div className="mt-6 pt-5 border-t border-surface-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-brand-200/90">
              {activeSegment === 'corporate'
                ? 'Butuh Surat Penawaran Harga (Quotation PDF) resmi atas nama perusahaan Anda untuk pengajuan internal?'
                : 'Butuh dokumen katalog harga resmi untuk dibagikan ke rekan bisnis atau diskusi tim internal?'}
            </p>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {activeSegment === 'corporate' && (
                <a
                  href="https://wa.me/6287804054071?text=Halo%20Taktis%20Digital%2C%20kami%20ingin%20meminta%20Surat%20Penawaran%20Harga%20resmi%20(PDF)%20untuk%20perusahaan%20kami."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-brand-50 text-brand-950 text-xs font-bold transition-all duration-150"
                >
                  <FileText className="w-4 h-4 shrink-0" />
                  <span>Minta Surat Penawaran PT</span>
                </a>
              )}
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

      </div>
    </section>
  );
}
