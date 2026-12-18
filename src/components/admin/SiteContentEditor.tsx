"use client";

import { useState, type ChangeEvent, type FormEvent } from 'react';
import { ChevronDown, ExternalLink, Save } from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { CONTENT_LIMIT, sitePages, type ContentFields, type SiteContent, type SitePage } from '@/lib/siteContent';

const languages = { id: 'Bahasa Indonesia', en: 'English' } as const;
const languageCodes = ['id', 'en'] as const;
const inputClass = 'w-full rounded-xl border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:border-brand-blue-600 focus:outline-none focus:ring-1 focus:ring-brand-blue-600';

const headerSection = { label: 'Pembuka Halaman', fields: ['eyebrow', 'title', 'description'] } as const;

const sectionsByPage = {
  home: [
    { label: 'Pembuka Halaman', fields: [...headerSection.fields, 'productsButton', 'salesButton'] },
    { label: 'Statistik Perusahaan', fields: ['capacityUnit', 'processingLabel', 'portLabel', 'industryLabel'] },
    { label: 'Pengolahan Mineral', fields: ['overviewTitle', 'overviewPlant', 'overviewTeam', 'aboutButton'] },
  ],
  about: [
    headerSection,
    { label: 'Gambaran Umum Perusahaan', fields: ['overviewTitle', 'overviewCompany', 'overviewPlant', 'overviewTeam'] },
    { label: 'Visi dan Misi', fields: ['visionTitle', 'vision', 'missionTitle', 'mission1', 'mission2', 'mission3', 'mission4', 'mission5', 'mission6'] },
    { label: 'Nilai Inti', fields: ['valuesTitle', 'valuesIntro'] },
    { label: 'Keberlanjutan', fields: ['sustainabilityTitle', 'sustainabilityIntro'] },
  ],
  location: [
    headerSection,
    { label: 'Lokasi Pabrik', fields: ['plantTitle'] },
    { label: 'Akses Transportasi dan Pelabuhan', fields: ['transport', 'port'] },
  ],
  operations: [
    headerSection,
    { label: 'Kapasitas Operasional', fields: ['capacityTitle', 'capacityIntro', 'capacityDetails'] },
    { label: 'Fasilitas Pabrik', fields: ['facilitiesTitle'] },
  ],
  products: [headerSection],
  specifications: [
    headerSection,
    { label: 'Varian Produk', fields: ['variantsTitle'] },
    { label: 'Parameter Kustomisasi', fields: ['customizationTitle'] },
    { label: 'Konsultasi Spesifikasi', fields: ['consultationTitle', 'consultationIntro', 'consultationDetails'] },
  ],
  industries: [
    headerSection,
    { label: 'Sektor Industri', fields: ['sectorsTitle', 'sectorsIntro'] },
  ],
  logistics: [
    headerSection,
    { label: 'Rantai Pasok dan Distribusi', fields: ['supplyTitle', 'inbound', 'overland', 'export'] },
    { label: 'Keunggulan Kompetitif', fields: ['advantagesTitle'] },
  ],
  contact: [
    headerSection,
    { label: 'Kontak Komersial', fields: ['salesTitle', 'salesIntro'] },
  ],
} satisfies {
  [Page in SitePage]: { label: string; fields: readonly (keyof (typeof sitePages)[Page]['fields'])[] }[];
};

export default function SiteContentEditor({ page }: { page: SitePage }) {
  const { siteContent, contentStatus, refreshSiteContent, saveSiteContent } = useAppContext();
  const [drafts, setDrafts] = useState<SiteContent>({});
  const [pendingSection, setPendingSection] = useState<string>();
  const [notice, setNotice] = useState<{ section: string; text: string; error?: boolean }>();
  const definition = sitePages[page];
  const fields: Record<string, { label: string; defaultValue: ContentFields[string] }> = definition.fields;

  function updateField(key: string, locale: keyof typeof languages, value: string, published: ContentFields[string]) {
    setNotice(undefined);
    setDrafts((previous) => ({
      ...previous,
      [page]: {
        ...previous[page],
        [key]: { ...(previous[page]?.[key] ?? published), [locale]: value },
      },
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>, section: string, changes: ContentFields) {
    event.preventDefault();
    if (pendingSection || Object.keys(changes).length === 0 || contentStatus !== 'ready') return;

    setPendingSection(section);
    setNotice(undefined);
    try {
      await saveSiteContent(page, changes);
      setDrafts((previous) => {
        const remaining = { ...previous[page] };
        for (const key of Object.keys(changes)) delete remaining[key];
        return { ...previous, [page]: remaining };
      });
      setNotice({ section, text: 'Perubahan bagian ini berhasil diterbitkan.' });
    } catch (error) {
      setNotice({ section, text: error instanceof Error ? error.message : 'Gagal menyimpan konten.', error: true });
    } finally {
      setPendingSection(undefined);
    }
  }

  return (
    <section className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm md:p-8">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="font-display text-xl font-bold text-brand-navy-950">{definition.label}</h1>
          <p className="mt-1 text-sm text-neutral-600">Pilih bagian yang ingin diedit dalam Bahasa Indonesia dan Inggris.</p>
        </div>
        <a href={definition.path} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-neutral-300 px-3 py-2 text-sm font-semibold text-brand-blue-700 hover:bg-neutral-50">
          Buka halaman <ExternalLink size={15} />
        </a>
      </div>

      {contentStatus === 'loading' && <p role="status" className="text-sm text-neutral-600">Memuat konten website…</p>}
      {contentStatus === 'error' && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <p role="alert">Konten website gagal dimuat dari database.</p>
          <button type="button" onClick={refreshSiteContent} className="mt-2 font-semibold underline">Coba lagi</button>
        </div>
      )}
      {contentStatus === 'ready' && (
        <div className="space-y-3">
          {sectionsByPage[page].map(({ label, fields: keys }, index) => {
            const section = `${page}-${keys[0]}`;
            const entries = keys.map((key) => {
              const field = fields[key];
              const published = siteContent[page]?.[key] ?? field.defaultValue;
              const value = drafts[page]?.[key] ?? published;
              return { key, ...field, published, value };
            });
            const changes: ContentFields = {};
            for (const { key, published, value } of entries) {
              if (value.id !== published.id || value.en !== published.en) changes[key] = value;
            }
            const hasChanges = Object.keys(changes).length > 0;
            const saving = pendingSection === section;

            return (
              <details key={section} open={index === 0} className="group rounded-xl border border-neutral-200">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl bg-neutral-50 px-4 py-3 text-sm font-bold text-brand-navy-950 focus-visible:outline-brand-blue-600 [&::-webkit-details-marker]:hidden">
                  {label}
                  <span className="flex items-center gap-2">
                    {hasChanges && <span className="text-xs font-medium text-amber-800">Belum disimpan</span>}
                    <ChevronDown size={16} aria-hidden="true" className="shrink-0 group-open:rotate-180" />
                  </span>
                </summary>
                <form onSubmit={(event) => handleSubmit(event, section, changes)} className="p-4 md:p-5">
                  <fieldset disabled={Boolean(pendingSection)} className="space-y-5">
                    {entries.map(({ key, label: fieldLabel, defaultValue, published, value }) => {
                      const multiline = Math.max(defaultValue.id.length, defaultValue.en.length) > 95;

                      return (
                        <div key={key} role="group" aria-labelledby={`content-${page}-${key}`} className="border-b border-neutral-100 pb-5">
                          <h2 id={`content-${page}-${key}`} className="mb-2 text-sm font-bold text-brand-navy-950">{fieldLabel}</h2>
                          <div className="grid gap-3 lg:grid-cols-2">
                            {languageCodes.map((locale) => {
                              const props = {
                                className: `mt-1 ${inputClass}`,
                                value: value[locale],
                                required: true,
                                maxLength: CONTENT_LIMIT,
                                onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
                                  updateField(key, locale, event.target.value, published),
                              };

                              return (
                                <label key={locale} className="block text-xs font-medium text-neutral-600">
                                  {languages[locale]}
                                  {multiline ? <textarea {...props} rows={4} /> : <input {...props} />}
                                </label>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </fieldset>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button type="submit" disabled={Boolean(pendingSection) || !hasChanges} className="inline-flex items-center gap-2 rounded-xl bg-brand-navy-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-navy-800 disabled:opacity-50">
                      <Save size={16} /> {saving ? 'Menyimpan…' : 'Simpan dan Terbitkan Bagian'}
                    </button>
                    {notice?.section === section && (
                      <p role={notice.error ? 'alert' : 'status'} className={`text-sm ${notice.error ? 'text-red-700' : 'text-green-700'}`}>{notice.text}</p>
                    )}
                  </div>
                </form>
              </details>
            );
          })}
        </div>
      )}
    </section>
  );
}
