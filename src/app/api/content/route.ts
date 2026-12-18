import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { query } from '@/lib/db';
import { CONTENT_LIMIT, isSitePage, sitePages, type BilingualText, type ContentFields, type SiteContent, type SitePage } from '@/lib/siteContent';

const settingPrefix = 'site_content:';
const settingKeys = Object.keys(sitePages).map((page) => settingPrefix + page);
const noStore = { 'Cache-Control': 'no-store' };

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function isText(value: unknown): value is string {
  return typeof value === 'string' && value.length <= CONTENT_LIMIT && value.trim().length > 0;
}

function parseFields(page: SitePage, value: unknown, strict = false): ContentFields | null {
  if (!isRecord(value)) return null;

  const fields: ContentFields = {};
  for (const [key, text] of Object.entries(value)) {
    const knownField = Object.prototype.hasOwnProperty.call(sitePages[page].fields, key);
    if (!knownField || !isRecord(text) || !isText(text.id) || !isText(text.en)) {
      if (strict) return null;
      continue;
    }
    const bilingual: BilingualText = { id: text.id.trim(), en: text.en.trim() };
    fields[key] = bilingual;
  }
  return fields;
}

export async function GET() {
  try {
    const rows = await query<{ setting_key: string; setting_value: unknown }[]>(
      `SELECT setting_key, setting_value FROM system_settings WHERE setting_key IN (${settingKeys.map(() => '?').join(', ')})`,
      settingKeys,
    );
    const content: SiteContent = {};
    for (const row of rows) {
      const page = row.setting_key.slice(settingPrefix.length);
      if (!isSitePage(page)) continue;
      const value = typeof row.setting_value === 'string' ? JSON.parse(row.setting_value) : row.setting_value;
      const fields = parseFields(page, value);
      if (fields) content[page] = fields;
    }

    return NextResponse.json({ content }, { headers: noStore });
  } catch {
    return NextResponse.json({ message: 'Konten situs gagal dimuat dari database.' }, { status: 503, headers: noStore });
  }
}

export async function PATCH(request: Request) {
  const session = await getSession();
  if (session?.role !== 'superadmin' && session?.role !== 'editor') {
    return NextResponse.json({ message: 'Sesi admin diperlukan untuk menyimpan konten.' }, { status: 401 });
  }

  const body: unknown = await request.json().catch(() => null);
  if (!isRecord(body) || !isSitePage(body.page)) {
    return NextResponse.json({ message: 'Halaman konten tidak valid.' }, { status: 400 });
  }

  const fields = parseFields(body.page, body.fields, true);
  if (!fields || Object.keys(fields).length === 0) {
    return NextResponse.json(
      { message: `Isi kedua bahasa untuk setiap kolom yang diubah (maksimal ${CONTENT_LIMIT} karakter).` },
      { status: 400 },
    );
  }

  const value = JSON.stringify(fields);
  try {
    await query(
      `INSERT INTO system_settings (setting_key, setting_value)
       VALUES (?, ?)
       ON DUPLICATE KEY UPDATE setting_value = JSON_MERGE_PATCH(setting_value, ?)`,
      [settingPrefix + body.page, value, value],
    );
    return NextResponse.json({ fields });
  } catch {
    return NextResponse.json({ message: 'Konten belum tersimpan. Database tidak dapat diakses.' }, { status: 503 });
  }
}
