"use client";

import React from 'react';
import { useAppContext, useSiteCopy } from '@/context/AppContext';
import { 
  CheckCircle2, Target, Eye, ShieldCheck, MapPin,
  Droplets, Wind, Leaf, FileCheck2, Recycle, Quote, ArrowRight, Sparkles, Handshake
} from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
  const { locale } = useAppContext();
  const copy = useSiteCopy('about');

  const environmentalPillars = [
    {
      icon: Leaf,
      title_id: 'Pemanfaatan Sumber Daya yang Efisien',
      title_en: 'Efficient utilization of natural resources.',
      desc_id: 'Pemanfaatan sumber daya alam secara bijak, bertanggung jawab, dan efisien.',
      desc_en: 'Efficient utilization of natural resources.'
    },
    {
      icon: Droplets,
      title_id: 'Pengelolaan Air yang Bertanggung Jawab',
      title_en: 'Responsible water management during washing processes.',
      desc_id: 'Pengelolaan air tertutup dan bertanggung jawab selama proses pencucian silika.',
      desc_en: 'Responsible water management during washing processes.'
    },
    {
      icon: Wind,
      title_id: 'Pengendalian Debu Operasional',
      title_en: 'Dust control throughout plant operations.',
      desc_id: 'Sistem penanganan dan pengendalian debu di seluruh area operasional pabrik.',
      desc_en: 'Dust control throughout plant operations.'
    },
    {
      icon: Recycle,
      title_id: 'Pengelolaan & Daur Ulang Limbah',
      title_en: 'Proper waste management and recycling where possible.',
      desc_id: 'Pengelolaan limbah yang tepat serta daur ulang material jika memungkinkan.',
      desc_en: 'Proper waste management and recycling where possible.'
    },
    {
      icon: FileCheck2,
      title_id: 'Kepatuhan Regulasi Lingkungan',
      title_en: 'Compliance with applicable Indonesian environmental regulations.',
      desc_id: 'Kepatuhan penuh terhadap undang-undang dan peraturan lingkungan hidup Indonesia yang berlaku.',
      desc_en: 'Compliance with applicable Indonesian environmental regulations.'
    },
    {
      icon: ShieldCheck,
      title_id: 'Lingkungan Kerja Bersih & Aman',
      title_en: 'Maintaining a clean, safe, and environmentally responsible workplace.',
      desc_id: 'Menjaga area tempat kerja tetap bersih, aman, dan bertanggung jawab terhadap lingkungan.',
      desc_en: 'Maintaining a clean, safe, and environmentally responsible workplace.'
    },
    {
      icon: Sparkles,
      title_id: 'Penyempurnaan Metode Pengolahan Ramah Lingkungan',
      title_en: 'Continuous improvement of environmentally friendly processing methods.',
      desc_id: 'Peningkatan berkelanjutan pada metode pemrosesan yang ramah lingkungan.',
      desc_en: 'Continuous improvement of environmentally friendly processing methods.'
    }
  ];

  return (
    <div className="w-full">
      {/* Page Header / Breadcrumb Hero */}
      <div className="bg-brand-navy-950 py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="relative max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
          <span className="font-sans font-semibold text-brand-gold-500 tracking-widest uppercase text-xs md:text-sm mb-3 block">
            {copy('eyebrow')}
          </span>
          <h1 className="font-display font-extrabold text-3xl md:text-5xl text-white mb-4">
            {copy('title')}
          </h1>
          <p className="text-neutral-300 max-w-2xl mx-auto text-sm md:text-base">
            {copy('description')}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-16 md:py-20">
        
        {/* Story Section */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-blue-50 text-brand-blue-600 text-xs font-semibold mb-4">
              <MapPin size={14} />
              <span>Rembang, Jawa Tengah</span>
            </div>
            <h2 className="font-display font-bold text-2xl md:text-4xl text-neutral-900 mb-6 leading-tight">
              {copy('overviewTitle')}
            </h2>
            <div className="space-y-4 text-neutral-600 leading-relaxed text-sm md:text-base">
              <p>
                {copy('overviewCompany')}
              </p>
              <p>
                {copy('overviewPlant')}
              </p>
              <p>
                {copy('overviewTeam')}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <img src="/plant.jpeg" alt="Plant Processing" className="rounded-2xl h-56 md:h-64 object-cover w-full shadow-lg" />
              <div className="bg-brand-navy-900 text-white p-5 rounded-2xl">
                <span className="font-display font-bold text-2xl text-brand-gold-400 block">50.000 MT</span>
                <span className="text-xs text-neutral-300">{locale === 'id' ? 'Kapasitas Produksi Bulanan' : 'Monthly Production Capacity'}</span>
              </div>
            </div>
            <div className="space-y-4 pt-6">
              <div className="bg-brand-gold-500 text-brand-navy-950 p-5 rounded-2xl">
                <span className="font-display font-bold text-2xl block">≥ 99.3%</span>
                <span className="text-xs font-semibold">{locale === 'id' ? 'Kemurnian SiO2 Kaca Float' : 'SiO2 Float Glass Purity'}</span>
              </div>
              <img src="/silika.jpeg" alt="Silica Mineral" className="rounded-2xl h-56 md:h-64 object-cover w-full shadow-lg" />
            </div>
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="bg-brand-navy-950 text-white rounded-3xl p-8 md:p-14 mb-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold-500/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="grid md:grid-cols-2 gap-12 relative z-10">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-brand-gold-500 text-brand-navy-950 rounded-xl flex items-center justify-center font-bold">
                  <Eye size={24} />
                </div>
                <h3 className="font-display font-bold text-2xl text-white">
                  {copy('visionTitle')}
                </h3>
              </div>
              <p className="text-base md:text-lg text-neutral-300 leading-relaxed font-normal bg-brand-navy-900/60 p-6 rounded-2xl border border-brand-navy-800">
                {copy('vision')}
              </p>
            </div>
            
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-brand-blue-600 text-white rounded-xl flex items-center justify-center font-bold">
                  <Target size={24} />
                </div>
                <h3 className="font-display font-bold text-2xl text-white">
                  {copy('missionTitle')}
                </h3>
              </div>
              <ul className="space-y-3.5">
                {[
                  copy('mission1'),
                  copy('mission2'),
                  copy('mission3'),
                  copy('mission4'),
                  copy('mission5'),
                  copy('mission6')
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-brand-gold-400 shrink-0 mt-1" />
                    <span className="text-neutral-300 text-sm leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Core Values (Section 9) */}
        <div className="mb-20">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="font-sans font-semibold text-brand-gold-600 tracking-widest uppercase text-xs mb-2 block">
              {locale === 'id' ? 'Etika Kerja & Budaya' : 'Work Ethics & Culture'}
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-neutral-900 mb-3">
              {copy('valuesTitle')}
            </h2>
            <p className="text-neutral-600 text-sm md:text-base">
              {copy('valuesIntro')}
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[
              {
                title_id: 'Integritas',
                title_en: 'Integrity',
                desc_id: 'Kami menjalankan bisnis dengan kejujuran, transparansi, akuntabilitas, dan standar etika tertinggi.',
                desc_en: 'We conduct our business with honesty, transparency, accountability, and the highest ethical standards.'
              },
              {
                title_id: 'Keunggulan',
                title_en: 'Excellence',
                desc_id: 'Kami berkomitmen untuk menghadirkan kualitas produk yang unggul serta senantiasa melampaui ekspektasi industri maupun pelanggan.',
                desc_en: 'We are committed to delivering superior product quality and consistently exceeding industry and customer expectations.'
              },              
              {
                title_id: 'Keandalan',
                title_en: 'Reliability',
                desc_id: 'Kami memenuhi komitmen melalui pasokan yang dapat diandalkan, kinerja yang konsisten, dan layanan profesional.',
                desc_en: 'We honour our commitments through dependable supply, consistent performance, and professional service.'
              },
              {
                title_id: 'Keselamatan & Keberlanjutan',
                title_en: 'Safety & Sustainability',
                desc_id: 'Kami memprioritaskan kesejahteraan karyawan, menjaga lingkungan, serta beroperasi secara bertanggung jawab demi kepentingan generasi mendatang.',
                desc_en: 'We prioritise the wellbeing of our people, protect the environment, and operate responsibly for the benefit of future generations'
              },
              {
                title_id: 'Kerja Sama Tim ',
                title_en: 'Teamwork',
                desc_id: 'Kami mendorong kolaborasi, rasa saling menghormati, dan tanggung jawab bersama, dengan menyadari bahwa sumber daya manusia merupakan kunci keberhasilan kami.',
                desc_en: 'We foster collaboration, mutual respect, and shared responsibility, recognising that our people are fundamental to our success.'
              },
              {
                title_id: 'Inovasi & Perbaikan Berkelanjutan',
                title_en: 'Innovation & Continuous Improvement',
                desc_id: 'Kami merangkul inovasi, berinvestasi pada teknologi dan sumber daya manusia, serta terus menyempurnakan proses kerja demi mencapai keunggulan operasional.',
                desc_en: 'We embrace innovation, invest in technology and people, and continuously improve our processes to achieve operational excellence.'
              }
            ].map((val, idx) => (
              <div key={idx} className="bg-white border border-neutral-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-brand-blue-50 text-brand-blue-600 flex items-center justify-center font-bold text-sm mb-4">
                    0{idx + 1}
                  </div>
                  <h4 className="font-display font-bold text-lg text-brand-navy-950 mb-2">
                    {locale === 'id' ? val.title_id : val.title_en}
                  </h4>
                  <p className="text-neutral-600 text-sm leading-relaxed">
                    {locale === 'id' ? val.desc_id : val.desc_en}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section: Lingkungan, Keberlanjutan & Komitmen (Section 10) */}
        <div className="bg-gradient-to-b from-neutral-50 to-neutral-100 rounded-3xl p-8 md:p-14 border border-neutral-200/80 shadow-sm mb-12">
          {/* Header */}
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold mb-4">
              <Leaf size={14} className="text-emerald-600" />
              <span>{locale === 'id' ? 'Keberlanjutan & Lingkungan Hidup' : 'Sustainability & Environmental Stewardship'}</span>
            </div>
            <h2 className="font-display font-bold text-2xl md:text-4xl text-neutral-900 mb-4 tracking-tight">
              {copy('sustainabilityTitle')}
            </h2>
            <p className="text-neutral-600 text-sm md:text-base leading-relaxed">
              {copy('sustainabilityIntro')}
            </p>
          </div>

          {/* 7 Environmental Pillars List (Full Width Stacked) */}
          <div className="mb-14">
            <h3 className="font-display font-bold text-lg md:text-xl text-brand-navy-950 mb-6 flex items-center gap-2">
              <span className="w-2 h-6 bg-emerald-600 rounded-full inline-block"></span>
              {locale === 'id' ? 'Komitmen Lingkungan Hidup' : 'Environmental Commitment'}
            </h3>
            <div className="flex flex-col gap-4">
              {environmentalPillars.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div 
                    key={idx} 
                    className="w-full bg-white rounded-2xl p-6 md:p-7 border border-neutral-200/80 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col md:flex-row md:items-center gap-5 md:gap-6 group"
                  >
                    <div className="flex items-center gap-3 shrink-0">
                      <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-200 shrink-0">
                        <IconComponent size={24} />
                      </div>
                      <span className="text-xs font-bold text-emerald-700 bg-emerald-100/60 px-2.5 py-1 rounded-md md:hidden">
                        Pilar 0{idx + 1}
                      </span>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1.5">
                        <span className="hidden md:inline-block text-xs font-bold text-emerald-700 bg-emerald-100/60 px-2.5 py-0.5 rounded-md shrink-0">
                          0{idx + 1}
                        </span>
                        <h4 className="font-display font-bold text-base md:text-lg text-neutral-900 leading-snug">
                          {locale === 'id' ? item.title_id : item.title_en}
                        </h4>
                      </div>
                      <p className="text-neutral-600 text-sm md:text-base leading-relaxed">
                        {locale === 'id' ? item.desc_id : item.desc_en}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="mt-6 text-neutral-600 text-sm md:text-base leading-relaxed italic bg-emerald-50/50 border border-emerald-200/50 p-4 rounded-xl">
              {locale === 'id'
                ? 'Kami percaya bahwa operasi yang berkelanjutan sangat penting bagi keberhasilan bisnis jangka panjang dan pengelolaan sumber daya alam yang bertanggung jawab.'
                : 'We believe that sustainable operations are essential for long-term business success and responsible stewardship of natural resources.'}
            </p>
          </div>

          {/* Partnership Commitment Card */}
          <div className="bg-brand-navy-950 text-white rounded-2xl p-8 md:p-10 relative overflow-hidden shadow-lg border border-brand-navy-800">
            <div className="absolute top-0 right-0 w-80 h-80 bg-brand-gold-500/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-brand-gold-500/20 text-brand-gold-400 flex items-center justify-center">
                  <Handshake size={22} />
                </div>
                <h3 className="font-display font-bold text-xl md:text-2xl text-white">
                  {locale === 'id' ? 'Komitmen' : 'Commitment'}
                </h3>
              </div>

              <div className="space-y-4 text-neutral-200 text-sm md:text-base leading-relaxed border-l-2 border-brand-gold-500/60 pl-6">
                <p>
                  {locale === 'id'
                    ? 'Di PT. Cempaga Karya Wijaya, kami berdedikasi untuk menjadi mitra tepercaya bagi industri yang membutuhkan pasir silika premium. Melalui teknologi pemrosesan modern, logistik strategis, manajemen berpengalaman, dan komitmen teguh terhadap kualitas, kami siap mendukung pertumbuhan berkelanjutan sektor manufaktur Indonesia sekaligus memperluas kehadiran kami di pasar internasional.'
                    : 'At PT. Cempaga Karya Wijaya, we are dedicated to becoming a trusted partner for industries requiring premium silica sand. Through modern processing technology, strategic logistics, experienced management, and an unwavering commitment to quality, we are ready to support the continued growth of Indonesia’s manufacturing sector while expanding our presence in international markets.'}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-brand-navy-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <span className="font-display font-semibold text-white block">PT. Cempaga Karya Wijaya</span>
                  <span className="text-xs text-neutral-400">{locale === 'id' ? 'Manajemen & Dewan Direksi' : 'Board of Directors & Executive Management'}</span>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-brand-gold-500 hover:bg-brand-gold-400 text-brand-navy-950 font-bold rounded-xl text-sm transition-colors shadow"
                >
                  <span>{locale === 'id' ? 'Hubungi Kami' : 'Contact Us'}</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
