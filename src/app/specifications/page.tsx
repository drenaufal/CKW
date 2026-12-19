"use client";

import React from 'react';
import { useAppContext, useSiteCopy } from '@/context/AppContext';
import { 
  Droplets, Sparkles, Layers, Sliders, Settings2, 
  FlaskConical, Filter, SunMedium, ShieldCheck, Package, 
  ArrowRight, CheckCircle2, FileCheck
} from 'lucide-react';
import Link from 'next/link';

export default function SpecificationsPage() {
  const { locale } = useAppContext();
  const copy = useSiteCopy('specifications');

  // Section 5: Varian Produk (Product Variants)
  const productVariants = [
    {
      num: '01',
      icon: Droplets,
      title_id: 'Pasir Silika yang Dicuci (Washed Silica Sand)',
      title_en: 'Washed Silica Sand',
      desc_id: 'Bebas lumpur dan kotoran organik.',
      desc_en: 'Clay-free and free from organic contaminants.'
    },
    {
      num: '02',
      icon: Sparkles,
      title_id: 'Pasir Silika Murni (Purified Silica Sand)',
      title_en: 'Purified Silica Sand',
      desc_id: 'Kadar SiO₂ tinggi dengan oksida pengotor minimal.',
      desc_en: 'High SiO₂ content with minimal oxide impurities.'
    },
    {
      num: '03',
      icon: Layers,
      title_id: 'Pasir Silika Bertingkat (Graded Silica Sand)',
      title_en: 'Graded Silica Sand',
      desc_id: 'Fraksi mesh spesifik dan seragam.',
      desc_en: 'Specific and uniform mesh fractions.'
    },
    {
      num: '04',
      icon: Sliders,
      title_id: 'Pasir Silika Campuran (Blended Silica Sand)',
      title_en: 'Blended Silica Sand',
      desc_id: 'Komposisi formula sesuai kebutuhan spesifik industri.',
      desc_en: 'Formula composition tailored to specific industrial needs.'
    },
    {
      num: '05',
      icon: Settings2,
      title_id: 'Produk Ukuran Partikel Sesuai Pesanan (Custom Sized Silica Sand)',
      title_en: 'Custom Particle Size Products',
      desc_id: 'Sesuai distribusi ukuran partikel pelanggan.',
      desc_en: 'Tailored to customer particle size distribution.'
    }
  ];

  // Section 5: Parameter Kustomisasi yang Dilayani
  const customizationParams = [
    {
      num: '01',
      icon: FlaskConical,
      title_id: 'Komposisi Kimia',
      title_en: 'Chemical composition',
      desc_id: 'Kadar SiO₂, Fe₂O₃, AI₂O₃, TiO₂, dan LOI.',
      desc_en: 'Assay levels of SiO₂, Fe₂O₃, AI₂O₃, TiO₂, and LOI.'
    },
    {
      num: '02',
      icon: Filter,
      title_id: 'Distribusi Ukuran Partikel',
      title_en: 'Particle size distribution',
      desc_id: 'Mesh 24 hingga 140, Mesh 30 hingga 140, Mesh 40 hingga 140, tingkat kehalusan AFS, serta sesuai dengan permintaan khusus dari klien.',
      desc_en: 'Mesh 24 to 140, Mesh 30 to 140, Mesh 40 to 140, AFS fineness, and as per the special requests of the clients.'
    },
    {
      num: '03',
      icon: SunMedium,
      title_id: 'Kandungan Kelembapan',
      title_en: 'Moisture content',
      desc_id: 'Kadar air alami setelah dicuci dan dibersihkan: 3,0% hingga 5,0%.',
      desc_en: '3.0% to 5.0% washed cleaned natural mositure content.'
    },
    {
      num: '04',
      icon: ShieldCheck,
      title_id: 'Tingkat Kebersihan',
      title_en: 'Cleanliness',
      desc_id: 'Bebas tanah lempung (clay-free) dan bebas bahan organik.',
      desc_en: 'Clay-free and free from organic contaminants.'
    },
    {
      num: '05',
      icon: Package,
      title_id: 'Persyaratan Pengemasan',
      title_en: 'Packaging requirements',
      desc_id: 'Jumbo Bag (1.0 - 1.5 MT) dengan/tanpa PE liner, kantong 50 kg, atau curah (bulk truk/tongkang).',
      desc_en: 'Jumbo Bag (1.0 - 1.5 MT) with/without PE liner, 50 kg bags, or bulk (truck/barge).'
    }
  ];

  return (
    <div className="w-full">
      {/* Hero Header */}
      <div className="bg-brand-navy-950 py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="relative max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <span className="font-sans font-semibold text-brand-gold-500 tracking-widest uppercase text-xs md:text-sm mb-3 block">
            {copy('eyebrow')}
          </span>
          <h1 className="font-display font-extrabold text-3xl md:text-5xl text-white mb-4">
            {copy('title')}
          </h1>
          <p className="text-neutral-300 max-w-3xl mx-auto text-sm md:text-base leading-relaxed">
            {copy('description')}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16 md:py-20">
        
        {/* Bagian 1: Varian Produk */}
        <div className="mb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-blue-50 text-brand-blue-600 text-xs font-semibold mb-3">
                <FileCheck size={14} />
                <span>{locale === 'id' ? 'Bagian 1: Varian Produk' : 'Part 1: Product Variants'}</span>
              </div>
              <h2 className="font-display font-bold text-2xl md:text-4xl text-neutral-900">
                {copy('variantsTitle')}
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 text-xs md:text-sm text-neutral-500">
              <CheckCircle2 size={16} className="text-brand-gold-600" />
              <span>{locale === 'id' ? '5 Varian Produk' : '5 Product Variants'}</span>
            </div>
          </div>

          {/* Mobile Swipe Cue */}
          <div className="flex items-center justify-between sm:hidden text-xs text-neutral-400 mb-3 px-1">
            <span className="inline-flex items-center gap-1 font-semibold text-brand-blue-600">
              <span>← Geser untuk melihat semua varian →</span>
            </span>
            <span className="text-[11px] font-semibold bg-neutral-100 text-neutral-600 px-2 py-0.5 rounded-full">
              5 Varian
            </span>
          </div>

          {/* Product Variants: Mobile Slide & Desktop Grid */}
          <div className="flex overflow-x-auto pb-4 pt-1 snap-x snap-mandatory gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-6 sm:overflow-visible sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden mb-12">
            {productVariants.map((variant) => {
              const IconComp = variant.icon;
              return (
                <div 
                  key={variant.num}
                  className="min-w-[280px] max-w-[320px] sm:min-w-0 sm:max-w-none flex-shrink-0 sm:flex-shrink snap-start bg-white rounded-2xl p-6 border border-neutral-200/90 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-brand-blue-50 text-brand-blue-600 flex items-center justify-center group-hover:bg-brand-navy-950 group-hover:text-brand-gold-400 transition-colors">
                        <IconComp size={24} />
                      </div>
                      <span className="text-xs font-bold font-mono text-brand-gold-600 bg-brand-gold-50 px-2.5 py-1 rounded-md">
                        {variant.num}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-base md:text-lg text-neutral-900 mb-2 leading-snug">
                      {locale === 'id' ? variant.title_id : variant.title_en}
                    </h3>

                    <p className="text-neutral-600 text-sm leading-relaxed">
                      {locale === 'id' ? variant.desc_id : variant.desc_en}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bagian 2: Parameter Kustomisasi yang Dilayani */}
        <div className="mb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-blue-50 text-brand-blue-600 text-xs font-semibold mb-3">
                <Sliders size={14} />
                <span>{locale === 'id' ? 'Bagian 2: Parameter Kustomisasi' : 'Part 2: Customization Parameters'}</span>
              </div>
              <h2 className="font-display font-bold text-2xl md:text-4xl text-neutral-900">
                {copy('customizationTitle')}
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 text-xs md:text-sm text-neutral-500">
              <CheckCircle2 size={16} className="text-brand-gold-600" />
              <span>{locale === 'id' ? '5 Parameter Kustomisasi' : '5 Customization Parameters'}</span>
            </div>
          </div>

          {/* Customization Parameters Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {customizationParams.map((param) => {
              const ParamIcon = param.icon;
              return (
                <div 
                  key={param.num}
                  className="bg-white rounded-2xl p-6 border border-neutral-200/90 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group hover:border-brand-blue-300"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-brand-blue-50 text-brand-navy-950 flex items-center justify-center group-hover:bg-brand-blue-600 group-hover:text-white transition-colors">
                        <ParamIcon size={24} />
                      </div>
                      <span className="text-xs font-bold font-mono text-brand-gold-600 bg-brand-gold-50 px-2.5 py-1 rounded-md">
                        {param.num}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-base md:text-lg text-neutral-900 mb-2">
                      {locale === 'id' ? param.title_id : param.title_en}
                    </h3>

                    <p className="text-neutral-600 text-sm leading-relaxed">
                      {locale === 'id' ? param.desc_id : param.desc_en}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA Card: Hubungi Sales & Minta Sampel */}
        {/* <div className="bg-brand-navy-950 text-white rounded-3xl p-8 md:p-12 border border-brand-navy-900 relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold-500/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="grid lg:grid-cols-3 gap-8 items-center relative z-10">
            <div className="lg:col-span-2 space-y-4">
              <span className="text-brand-gold-400 font-semibold text-xs uppercase tracking-widest block">
                {copy('consultationTitle')}
              </span>
              <h3 className="font-display font-bold text-2xl md:text-3xl text-white">
                {copy('consultationIntro')}
              </h3>
              <p className="text-neutral-300 text-sm md:text-base leading-relaxed">
                {copy('consultationDetails')}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-300 bg-brand-navy-900 px-3 py-1.5 rounded-lg border border-brand-navy-800">
                  <CheckCircle2 size={14} className="text-brand-gold-400" /> Analisis Sampel Gratis
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-300 bg-brand-navy-900 px-3 py-1.5 rounded-lg border border-brand-navy-800">
                  <CheckCircle2 size={14} className="text-brand-gold-400" /> Sertifikat Analisis (COA)
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-300 bg-brand-navy-900 px-3 py-1.5 rounded-lg border border-brand-navy-800">
                  <CheckCircle2 size={14} className="text-brand-gold-400" /> Pasokan Berkelanjutan
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
              <Link 
                href="/contact" 
                className="px-6 py-3.5 bg-brand-gold-500 hover:bg-brand-gold-400 text-brand-navy-950 font-bold rounded-xl text-center text-sm transition-colors shadow flex items-center justify-center gap-2"
              >
                <span>{locale === 'id' ? 'Konsultasi Spesifikasi / RFQ' : 'Consult Specifications / RFQ'}</span>
                <ArrowRight size={16} />
              </Link>
              <Link 
                href="/products" 
                className="px-6 py-3.5 bg-brand-navy-900 hover:bg-brand-navy-800 text-white border border-brand-navy-700 font-semibold rounded-xl text-center text-sm transition-colors"
              >
                {locale === 'id' ? 'Lihat Katalog Produk' : 'View Product Catalog'}
              </Link>
            </div>
          </div>
        </div> */}

      </div>
    </div>
  );
}
