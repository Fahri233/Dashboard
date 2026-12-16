import { K3Finding, KategoriType } from '../types/k3';

export interface IcdReferenceItem {
  code: string;
  system: 'ICD-10' | 'ICD-9-CM';
  titleId: string;
  titleEn: string;
  kategori: KategoriType;
  triggerKeywords: string[];
  notesId: string;
  notesEn: string;
}

export const ICD_REFERENCES: IcdReferenceItem[] = [
  {
    code: 'M54.5',
    system: 'ICD-10',
    titleId: 'Nyeri punggung bawah (Low back pain) akibat postur duduk / rak berkas',
    titleEn: 'Low back pain due to non-ergonomic sitting posture / high filing racks',
    kategori: 'Ergonomi',
    triggerKeywords: ['postur', 'duduk', 'punggung', 'monitor', 'kursi'],
    notesId: 'Gunakan karakter ke-4 (.5) untuk spesifikasi regio lumbal; padukan dengan Z57.8 bila faktor risiko kerja.',
    notesEn: 'Use 4th character (.5) for lumbar region specificity; pair with Z57.8 for occupational risk factor.'
  },
  {
    code: 'M77.9 / G56.0',
    system: 'ICD-10',
    titleId: 'Nyeri pergelangan tangan / Carpal Tunnel Syndrome akibat input data berulang',
    titleEn: 'Wrist pain / Carpal tunnel syndrome from repetitive computer data entry',
    kategori: 'Ergonomi',
    triggerKeywords: ['pergelangan', 'tangan', 'berulang', 'keyboard'],
    notesId: 'Tentukan sisi ekstremitas dan bedakan nyeri sendi/enthesopathy (M77.9) dengan kompresi saraf medianus (G56.0).',
    notesEn: 'Specify affected limb and distinguish unspecified enthesopathy (M77.9) from median nerve compression (G56.0).'
  },
  {
    code: 'W01 / S90-S99',
    system: 'ICD-10',
    titleId: 'Cedera akibat terpeleset/tersandung di permukaan yang sama (lantai licin/kabel)',
    titleEn: 'Fall on same level from slipping or tripping (wet floor / loose cables)',
    kategori: 'Fisik',
    triggerKeywords: ['licin', 'basah', 'kepleset', 'terpeleset', 'kabel'],
    notesId: 'Kode cedera anatomis (mis. S93.4 keseleo pergelangan kaki) wajib disertai kode sebab luar (W01) dan tempat kejadian.',
    notesEn: 'Anatomical injury code (e.g., S93.4 ankle sprain) must be paired with external cause code (W01) and place of occurrence.'
  },
  {
    code: 'Z20.9 / Z57.8',
    system: 'ICD-10',
    titleId: 'Kontak / paparan penyakit menular, cairan tubuh, atau agen biologis di fasyankes',
    titleEn: 'Contact with and exposure to communicable diseases or biological hazards',
    kategori: 'Biologis',
    triggerKeywords: ['pasien', 'penyakit', 'cairan', 'udara', 'infeksi', 'terkontaminasi', 'kerumunan'],
    notesId: 'Z20.- dipakai untuk riwayat kontak/paparan infeksi; Z57.8 untuk paparan faktor risiko di tempat kerja.',
    notesEn: 'Z20.- is used for suspected exposure to communicable disease; Z57.8 for occupational exposure to risk factors.'
  },
  {
    code: 'Z73.0 / F43.0',
    system: 'ICD-10',
    titleId: 'Kelelahan kerja (Burn-out) / reaksi stres akut akibat beban kerja & antrean',
    titleEn: 'Burn-out / acute stress reaction due to excessive workload and queues',
    kategori: 'Psikososial',
    triggerKeywords: ['stres', 'beban', 'antrean', 'kepadatan'],
    notesId: 'Bedakan faktor kondisi kerja (Z73.0, kategori Z) dengan gangguan reaksi stres klinis (F43.0) sesuai rekam medis.',
    notesEn: 'Distinguish occupational burn-out factor (Z73.0, Z-chapter) from clinical acute stress reaction (F43.0).'
  },
  {
    code: 'H83.3 / H53.1',
    system: 'ICD-10',
    titleId: 'Gangguan akibat kebisingan atau kelelahan visual (pencahayaan kurang)',
    titleEn: 'Noise effects on inner ear or subjective visual disturbances (poor lighting)',
    kategori: 'Fisik',
    triggerKeywords: ['bising', 'suara', 'pencahayaan', 'mata'],
    notesId: 'H83.3 untuk efek bising pada telinga dalam; H53.1 untuk keluhan ketegangan/gangguan penglihatan subjektif.',
    notesEn: 'H83.3 for noise effects on inner ear; H53.1 for subjective visual discomfort/eyestrain.'
  },
  {
    code: '89.03',
    system: 'ICD-9-CM',
    titleId: 'Wawancara dan evaluasi medis menyeluruh (konsultasi K3 petugas)',
    titleEn: 'Interview and evaluation, described as comprehensive (OHS medical consultation)',
    kategori: 'Biologis',
    triggerKeywords: ['evaluasi', 'konsultasi', 'pemantauan'],
    notesId: 'Kode tindakan evaluasi & konsultasi klinis pasca paparan atau skrining kesehatan kerja petugas UKRM.',
    notesEn: 'Procedure code for comprehensive clinical evaluation following exposure or UKRM staff screening.'
  },
  {
    code: '93.39',
    system: 'ICD-9-CM',
    titleId: 'Terapi fisik / rehabilitasi ergonomi lainnya (fisioterapi keluhan muskuloskeletal)',
    titleEn: 'Other physical therapy (musculoskeletal ergonomic rehabilitation)',
    kategori: 'Ergonomi',
    triggerKeywords: ['ergonomi', 'otot', 'punggung', 'pergelangan'],
    notesId: 'Tindakan fisioterapi/rehabilitasi untuk keluhan nyeri punggung atau cedera regangan berulang.',
    notesEn: 'Physical therapy procedure code for work-related back pain or repetitive strain injury.'
  },
  {
    code: '99.29',
    system: 'ICD-9-CM',
    titleId: 'Pemberian profilaksis / imunisasi atau injeksi terapeutik lainnya pasca paparan',
    titleEn: 'Injection or infusion of other therapeutic or prophylactic substance',
    kategori: 'Biologis',
    triggerKeywords: ['apd', 'cairan', 'infeksi', 'jarum'],
    notesId: 'Digunakan bila petugas mendapatkan profilaksis atau tindakan imunisasi pasca paparan biologis.',
    notesEn: 'Used when staff receive post-exposure prophylaxis or preventive immunization.'
  }
];

export const ICD_CODING_RULES = {
  id: [
    'Tentukan Lead Term (istilah utama) dari keluhan atau diagnosis cedera kerja pada rekam medis.',
    'Telusuri terlebih dahulu di Indeks Alfabetis (Volume 3 ICD-10 / Indeks Prosedur ICD-9-CM), lalu wajib verifikasi di Daftar Tabulasi (Volume 1).',
    'Perhatikan karakter ke-4 atau ke-5 untuk spesifisitas lokasi anatomis cedera dan sifat tindakan.',
    'Untuk kasus cedera/kecelakaan kerja (mis. terpeleset), sertakan kode Sebab Luar (External Cause V01–Y98) serta kode Z57.- bila relevan.'
  ],
  en: [
    'Identify the Lead Term from the clinical complaint or occupational injury diagnosis in the medical record.',
    'Look up the term in the Alphabetical Index first (ICD-10 Vol. 3 / ICD-9-CM Index), then always verify in the Tabular List (Vol. 1).',
    'Assign 4th or 5th characters for anatomical site specificity and exact procedure classification.',
    'For workplace accidents (e.g., slipping), pair the injury code with an External Cause code (V01–Y98) and Z57.- when applicable.'
  ]
};

export function suggestIcdForFinding(finding: Pick<K3Finding, 'potensiBahaya' | 'kategori'>): IcdReferenceItem {
  const haystack = finding.potensiBahaya.toLowerCase();
  const icd10Items = ICD_REFERENCES.filter(item => item.system === 'ICD-10');

  for (const item of icd10Items) {
    if (item.triggerKeywords.some(kw => haystack.includes(kw))) {
      return item;
    }
  }

  return (
    icd10Items.find(item => item.kategori === finding.kategori) ||
    icd10Items[0]
  );
}

export interface GlossaryItem {
  idTerm: string;
  enTerm: string;
  category: string;
  exampleId: string;
  exampleEn: string;
}

export const K3_GLOSSARY: GlossaryItem[] = [
  {
    idTerm: 'Potensi Bahaya',
    enTerm: 'Hazard Potential',
    category: 'Umum / General',
    exampleId: 'Identifikasi potensi bahaya di meja pendaftaran.',
    exampleEn: 'Identify hazard potentials at the registration desk.'
  },
  {
    idTerm: 'Postur Duduk Tidak Ergonomis',
    enTerm: 'Non-Ergonomic Sitting Posture',
    category: 'Ergonomi',
    exampleId: 'Atur tinggi kursi agar sejajar dengan monitor.',
    exampleEn: 'Adjust chair height to align with the monitor.'
  },
  {
    idTerm: 'Nyeri Pergelangan Tangan / Gerakan Berulang',
    enTerm: 'Wrist Pain / Repetitive Motion Strain',
    category: 'Ergonomi',
    exampleId: 'Gunakan keyboard ergonomis saat input data.',
    exampleEn: 'Use an ergonomic keyboard during data entry.'
  },
  {
    idTerm: 'Paparan Penyakit / Agen Biologis',
    enTerm: 'Communicable Disease / Biological Exposure',
    category: 'Biologis',
    exampleId: 'Gunakan APD lengkap saat melayani pasien infeksius.',
    exampleEn: 'Wear full PPE when serving infectious patients.'
  },
  {
    idTerm: 'Kontak Cairan Tubuh',
    enTerm: 'Body Fluid Exposure / Contact',
    category: 'Biologis',
    exampleId: 'Wajib memakai sarung tangan medis.',
    exampleEn: 'Medical gloves are mandatory.'
  },
  {
    idTerm: 'Lantai Licin / Terpeleset',
    enTerm: 'Slippery Floor / Slip Hazard',
    category: 'Fisik',
    exampleId: 'Pasang papan peringatan lantai basah.',
    exampleEn: 'Place a wet floor warning sign.'
  },
  {
    idTerm: 'Kabel Berserakan',
    enTerm: 'Loose / Unmanaged Cables',
    category: 'Fisik',
    exampleId: 'Rapikan kabel dengan pelindung lantai.',
    exampleEn: 'Organize cables with floor cable covers.'
  },
  {
    idTerm: 'Beban Kerja Berlebih & Stres Kerja',
    enTerm: 'Excessive Workload & Occupational Stress',
    category: 'Psikososial',
    exampleId: 'Lakukan rotasi petugas dan pengaturan antrean.',
    exampleEn: 'Rotate staff shifts and manage patient queues.'
  },
  {
    idTerm: 'Alat Pelindung Diri (APD)',
    enTerm: 'Personal Protective Equipment (PPE)',
    category: 'Pengendalian / Control',
    exampleId: 'Masker, sarung tangan, dan pelindung wajah.',
    exampleEn: 'Masks, gloves, and face shields.'
  },
  {
    idTerm: 'Tindakan Pengendalian Risiko',
    enTerm: 'Risk Control Measures',
    category: 'Pengendalian / Control',
    exampleId: 'Eliminasi, substitusi, rekayasa teknik, administratif, APD.',
    exampleEn: 'Elimination, substitution, engineering, administrative, PPE.'
  }
];
