import { describe, it, expect, vi, afterEach } from 'vitest';
import * as XLSX from 'xlsx';
import seedData from '../data/seed.json';
import { K3Finding } from '../types/k3';
import {
  EXCEL_EXPORT_HEADERS,
  buildExcelWorkbook,
  fetchLatestFindingsForExport
} from './excel-export';

describe('Excel Export (tblK3 compatibility & API fetch)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('membuat workbook dengan nama sheet Database dan urutan 10 kolom sesuai tblK3', () => {
    const sample = (seedData as K3Finding[]).slice(0, 3);
    const wb = buildExcelWorkbook(sample);

    expect(wb.SheetNames).toEqual(['Database']);

    const ws = wb.Sheets['Database'];
    const headerRow = XLSX.utils.sheet_to_json(ws, { header: 1 })[0] as string[];
    expect(headerRow).toEqual([...EXCEL_EXPORT_HEADERS]);
    expect(headerRow).toEqual([
      'No',
      'Tanggal',
      'Lokasi',
      'Aktivitas',
      'Potensi Bahaya',
      'Kategori',
      'Tingkat Risiko',
      'Pengendalian',
      'Status',
      'Keterangan'
    ]);
  });

  it('menulis kolom Tanggal sebagai Excel serial date dd/mm/yyyy agar kompatibel dengan PivotTable DASHBOARD.xlsx', () => {
    const sample = (seedData as K3Finding[]).slice(0, 1); // 2025-01-02 -> serial 45659
    const wb = buildExcelWorkbook(sample);
    const buf = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' });
    const reread = XLSX.read(buf, { type: 'buffer' });
    const ws = reread.Sheets['Database'];

    expect(ws['A2']?.v).toBe(1);
    expect(ws['B2']?.t).toBe('n');
    expect(ws['B2']?.v).toBe(45659);
    expect(ws['B2']?.w).toBe('02/01/2025');
  });

  it('mengambil data terbaru langsung dari /api/findings tanpa fallback seed dan mengurutkan berdasarkan No', async () => {
    const mockRows: K3Finding[] = [
      { ...(seedData[1] as K3Finding), no: 2 },
      { ...(seedData[0] as K3Finding), no: 1 }
    ];

    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      text: async () => JSON.stringify({ success: true, data: mockRows })
    });
    vi.stubGlobal('fetch', fetchMock);

    const result = await fetchLatestFindingsForExport();

    expect(fetchMock).toHaveBeenCalledWith(
      '/api/findings',
      expect.objectContaining({ method: 'GET', cache: 'no-store' })
    );
    expect(result.map(r => r.no)).toEqual([1, 2]);
  });

  it('mengembalikan array kosong jika database Turso kosong (tidak memakai data seed)', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        text: async () => JSON.stringify({ success: true, data: [] })
      })
    );

    const result = await fetchLatestFindingsForExport();
    expect(result).toEqual([]);
  });

  it('melempar error jika API gagal merespon', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
        text: async () => JSON.stringify({ error: 'Database unavailable' })
      })
    );

    await expect(fetchLatestFindingsForExport()).rejects.toThrow('Database unavailable');
  });
});

