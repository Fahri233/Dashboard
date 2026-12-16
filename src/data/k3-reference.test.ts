import { describe, it, expect } from 'vitest';
import { ICD_REFERENCES, K3_GLOSSARY, suggestIcdForFinding } from './k3-reference';

describe('K3 Reference (ICD-10/9-CM & Bilingual Glossary)', () => {
  it('menyediakan daftar kode ICD-10, ICD-9-CM, dan glosarium dwibahasa yang lengkap', () => {
    expect(ICD_REFERENCES.some(item => item.system === 'ICD-10')).toBe(true);
    expect(ICD_REFERENCES.some(item => item.system === 'ICD-9-CM')).toBe(true);
    expect(K3_GLOSSARY.length).toBeGreaterThanOrEqual(8);
  });

  it('menyarankan kode ICD-10 yang tepat berdasarkan potensi bahaya', () => {
    const ergo = suggestIcdForFinding({
      potensiBahaya: 'Postur duduk tidak ergonomis',
      kategori: 'Ergonomi'
    });
    expect(ergo.code).toBe('M54.5');

    const slip = suggestIcdForFinding({
      potensiBahaya: 'Kepleset',
      kategori: 'Biologis'
    });
    expect(slip.code).toContain('W01');

    const bio = suggestIcdForFinding({
      potensiBahaya: 'Kontak dengan pasien',
      kategori: 'Biologis'
    });
    expect(bio.code).toContain('Z20.9');
  });
});
