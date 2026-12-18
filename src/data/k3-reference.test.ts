import { describe, it, expect } from 'vitest';
import { ICD_REFERENCES, K3_GLOSSARY, suggestIcdForFinding } from './k3-reference';

describe('K3 Reference (ICD-10/9-CM & Bilingual Glossary)', () => {
  it('menyediakan daftar kode ICD-10, ICD-9-CM, dan glosarium dwibahasa yang lengkap', () => {
    expect(ICD_REFERENCES.some(item => item.system === 'ICD-10')).toBe(true);
    expect(ICD_REFERENCES.some(item => item.system === 'ICD-9-CM')).toBe(true);
    expect(ICD_REFERENCES.some(item => item.kategori === 'Kimia')).toBe(true);
    expect(K3_GLOSSARY.length).toBeGreaterThanOrEqual(8);
  });

  it('menyarankan kode ICD-10 yang tepat berdasarkan potensi bahaya terbaru di database', () => {
    expect(
      suggestIcdForFinding({ potensiBahaya: 'Postur duduk tidak ergonomis', kategori: 'Ergonomi' }).code
    ).toBe('M54.5');

    expect(
      suggestIcdForFinding({ potensiBahaya: 'Nyeri leher akibat layar terlalu tinggi', kategori: 'Ergonomi' }).code
    ).toBe('M54.2');

    expect(
      suggestIcdForFinding({ potensiBahaya: 'Tertusuk jarum suntik', kategori: 'Biologis' }).code
    ).toContain('W46');

    expect(
      suggestIcdForFinding({ potensiBahaya: 'Paparan cairan antiseptik', kategori: 'Kimia' }).code
    ).toContain('T59.8');

    expect(
      suggestIcdForFinding({ potensiBahaya: 'Debu kertas dan tinta', kategori: 'Kimia' }).code
    ).toContain('J68.0');

    expect(
      suggestIcdForFinding({ potensiBahaya: 'Suhu ruangan panas', kategori: 'Fisik' }).code
    ).toContain('T67.0');

    expect(
      suggestIcdForFinding({ potensiBahaya: 'Kepleset', kategori: 'Biologis' }).code
    ).toContain('W01');
  });
});
