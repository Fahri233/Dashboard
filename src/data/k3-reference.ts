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
    code: 'M54.2',
    system: 'ICD-10',
    titleId: 'Nyeri leher (Cervicalgia) akibat posisi layar / monitor terlalu tinggi',
    titleEn: 'Cervicalgia (neck pain) due to overly high monitor placement',
    kategori: 'Ergonomi',
    triggerKeywords: ['leher', 'layar'],
    notesId: 'Gunakan M54.2 untuk nyeri regio servikal akibat posisi monitor tidak sejajar pandangan mata; padukan Z57.8 bila faktor kerja.',
    notesEn: 'Use M54.2 for cervical spine pain caused by misaligned monitor height; pair with Z57.8 for occupational factor.'
  },
  {
    code: 'M54.5',
    system: 'ICD-10',
    titleId: 'Nyeri punggung bawah (Low back pain) akibat postur duduk / membungkuk',
    titleEn: 'Low back pain due to non-ergonomic sitting or bending posture',
    kategori: 'Ergonomi',
    triggerKeywords: ['postur', 'duduk', 'punggung', 'sandaran', 'membungkuk', 'monitor', 'kursi'],
    notesId: 'Gunakan karakter ke-4 (.5) untuk spesifikasi regio lumbal; padukan dengan Z57.8 bila faktor risiko kerja.',
    notesEn: 'Use 4th character (.5) for lumbar region specificity; pair with Z57.8 for occupational risk factor.'
  },
  {
    code: 'M77.9 / G56.0',
    system: 'ICD-10',
    titleId: 'Nyeri pergelangan tangan / Carpal Tunnel Syndrome akibat mouse & keyboard',
    titleEn: 'Wrist pain / Carpal tunnel syndrome from repetitive mouse & keyboard use',
    kategori: 'Ergonomi',
    triggerKeywords: ['pergelangan', 'tangan', 'berulang', 'keyboard', 'mouse'],
    notesId: 'Tentukan sisi ekstremitas dan bedakan nyeri sendi/enthesopathy (M77.9) dengan kompresi saraf medianus (G56.0).',
    notesEn: 'Specify affected limb and distinguish unspecified enthesopathy (M77.9) from median nerve compression (G56.0).'
  },
  {
    code: 'W46 / Z20.9',
    system: 'ICD-10',
    titleId: 'Tertusuk jarum suntik medis (Needlestick injury & risiko paparan infeksi)',
    titleEn: 'Contact with hypodermic needle (Needlestick injury & infection exposure)',
    kategori: 'Biologis',
    triggerKeywords: ['jarum', 'tertusuk', 'suntik'],
    notesId: 'Gunakan kode sebab luar W46 (tertusuk jarum suntik) disertai kode cedera terbuka lokal (mis. S61.0) dan Z20.9 untuk skrining paparan.',
    notesEn: 'Use external cause code W46 (hypodermic needle contact) paired with open wound code (e.g., S61.0) and Z20.9 for exposure screening.'
  },
  {
    code: 'Z20.9 / Z57.8',
    system: 'ICD-10',
    titleId: 'Kontak / paparan penyakit menular, darah, cairan tubuh, atau limbah medis',
    titleEn: 'Contact with and exposure to communicable diseases, blood, or medical waste',
    kategori: 'Biologis',
    triggerKeywords: ['pasien', 'penyakit', 'cairan tubuh', 'darah', 'udara', 'infeksi', 'terkontaminasi', 'kerumunan', 'limbah'],
    notesId: 'Z20.- dipakai untuk riwayat kontak/paparan infeksi; Z57.8 untuk paparan faktor risiko biologis di tempat kerja.',
    notesEn: 'Z20.- is used for suspected exposure to communicable disease; Z57.8 for occupational exposure to biological risk factors.'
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
    code: 'H83.3 / H53.1',
    system: 'ICD-10',
    titleId: 'Gangguan akibat kebisingan atau kelelahan visual (pencahayaan redup/kurang)',
    titleEn: 'Noise effects on inner ear or visual discomfort (poor/dim lighting)',
    kategori: 'Fisik',
    triggerKeywords: ['bising', 'suara', 'pencahayaan', 'penerangan', 'redup', 'mata'],
    notesId: 'H83.3 untuk efek bising pada telinga dalam; H53.1 untuk keluhan ketegangan/gangguan penglihatan subjektif.',
    notesEn: 'H83.3 for noise effects on inner ear; H53.1 for subjective visual discomfort/eyestrain.'
  },
  {
    code: 'T67.0 / Z57.6',
    system: 'ICD-10',
    titleId: 'Paparan suhu ruangan panas berlebih / kelelahan panas di tempat kerja',
    titleEn: 'Exposure to extreme workplace heat / heat exhaustion',
    kategori: 'Fisik',
    triggerKeywords: ['suhu', 'panas'],
    notesId: 'Gunakan Z57.6 untuk paparan suhu ekstrem di lingkungan kerja; tambahkan T67.- bila timbul gejala klinis heat exhaustion/syncope.',
    notesEn: 'Use Z57.6 for occupational exposure to extreme temperature; add T67.- if clinical heat exhaustion/syncope occurs.'
  },
  {
    code: 'J68.0 / L23.8 / Z57.2',
    system: 'ICD-10',
    titleId: 'Iritasi saluran napas atau dermatitis akibat paparan debu kertas dan tinta',
    titleEn: 'Respiratory irritation or contact dermatitis from paper dust and printer ink',
    kategori: 'Kimia',
    triggerKeywords: ['debu', 'kertas', 'tinta'],
    notesId: 'Z57.2 untuk paparan debu di tempat kerja; J68.0/L23.8 bila terjadi iritasi bronkitis kimiawi atau dermatitis kontak alergi.',
    notesEn: 'Z57.2 for occupational dust exposure; J68.0/L23.8 if chemical bronchitis or allergic contact dermatitis develops.'
  },
  {
    code: 'T59.8 / L24.2 / Z57.5',
    system: 'ICD-10',
    titleId: 'Paparan uap bahan sterilisasi, pembersih lantai, atau cairan antiseptik',
    titleEn: 'Exposure to sterilization fumes, floor cleaner vapors, or antiseptic liquids',
    kategori: 'Kimia',
    triggerKeywords: ['antiseptik', 'pembersih', 'sterilisasi', 'uap', 'bau', 'kimia'],
    notesId: 'Z57.5 untuk paparan bahan toksik/kimia kerja; L24.2 untuk dermatitis kontak iritan pelarut/antiseptik; T59.8 untuk efek inhalasi uap.',
    notesEn: 'Z57.5 for occupational toxic exposure; L24.2 for irritant contact dermatitis; T59.8 for inhaled toxic vapor effects.'
  },
  {
    code: 'Z73.0 / F43.0',
    system: 'ICD-10',
    titleId: 'Kelelahan kerja (Burn-out) / stres akibat beban kerja, shift, konflik, & antrean',
    titleEn: 'Burn-out / acute stress from workload, long shifts, conflicts, & queues',
    kategori: 'Psikososial',
    triggerKeywords: ['stres', 'stress', 'beban', 'antrean', 'antre', 'kepadatan', 'emosi', 'tekanan', 'kelelahan', 'shift', 'konflik'],
    notesId: 'Bedakan faktor kondisi kerja (Z73.0, kategori Z) dengan gangguan reaksi stres klinis (F43.0) sesuai rekam medis.',
    notesEn: 'Distinguish occupational burn-out factor (Z73.0, Z-chapter) from clinical acute stress reaction (F43.0).'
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
    triggerKeywords: ['ergonomi', 'otot', 'punggung', 'pergelangan', 'leher'],
    notesId: 'Tindakan fisioterapi/rehabilitasi untuk keluhan nyeri punggung, leher, atau cedera regangan berulang.',
    notesEn: 'Physical therapy procedure code for work-related back, neck, or repetitive strain injury.'
  },
  {
    code: '99.29',
    system: 'ICD-9-CM',
    titleId: 'Pemberian profilaksis / imunisasi atau injeksi terapeutik pasca paparan jarum/biologis',
    titleEn: 'Injection or infusion of therapeutic or prophylactic substance post-exposure',
    kategori: 'Biologis',
    triggerKeywords: ['apd', 'cairan', 'infeksi', 'jarum', 'darah'],
    notesId: 'Digunakan bila petugas mendapatkan profilaksis pasca paparan (PPP) atau imunisasi akibat tertusuk jarum/kontak darah.',
    notesEn: 'Used when staff receive post-exposure prophylaxis (PEP) or immunization after needlestick/blood contact.'
  }
];

export const ICD_CODING_RULES = {
  id: [
    'Tentukan Lead Term (istilah utama) dari keluhan atau diagnosis cedera kerja pada rekam medis.',
    'Telusuri terlebih dahulu di Indeks Alfabetis (Volume 3 ICD-10 / Indeks Prosedur ICD-9-CM), lalu wajib verifikasi di Daftar Tabulasi (Volume 1).',
    'Perhatikan karakter ke-4 atau ke-5 untuk spesifisitas lokasi anatomis cedera dan sifat tindakan.',
    'Untuk kasus cedera/kecelakaan kerja (mis. terpeleset W01, tertusuk jarum W46), sertakan kode Sebab Luar (V01–Y98) serta kode Z57.- bila relevan.'
  ],
  en: [
    'Identify the Lead Term from the clinical complaint or occupational injury diagnosis in the medical record.',
    'Look up the term in the Alphabetical Index first (ICD-10 Vol. 3 / ICD-9-CM Index), then always verify in the Tabular List (Vol. 1).',
    'Assign 4th or 5th characters for anatomical site specificity and exact procedure classification.',
    'For workplace accidents (e.g., slip W01, needlestick W46), pair the injury code with an External Cause code (V01–Y98) and Z57.- when applicable.'
  ]
};

export function suggestIcdForFinding(finding: Pick<K3Finding, 'potensiBahaya' | 'kategori'>): IcdReferenceItem {
  const haystack = finding.potensiBahaya.toLowerCase();
  const icd10Items = ICD_REFERENCES.filter(item => item.system === 'ICD-10');

  // 1. Prioritaskan kecocokan kategori + kata kunci spesifik
  for (const item of icd10Items) {
    if (item.kategori === finding.kategori && item.triggerKeywords.some(kw => haystack.includes(kw))) {
      return item;
    }
  }

  // 2. Fallback kecocokan kata kunci lintas kategori (misal heuristik Kepleset)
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
    exampleId: 'Identifikasi potensi bahaya di meja pendaftaran & ruang rekam medis.',
    exampleEn: 'Identify hazard potentials at the registration desk and medical records room.'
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
    exampleId: 'Gunakan keyboard dan mouse ergonomis saat input data.',
    exampleEn: 'Use an ergonomic keyboard and mouse during data entry.'
  },
  {
    idTerm: 'Tertusuk Jarum Suntik (Needlestick)',
    enTerm: 'Needlestick Injury',
    category: 'Biologis',
    exampleId: 'Buang jarum langsung ke safety box tanpa recapping.',
    exampleEn: 'Dispose needles directly into a sharps container without recapping.'
  },
  {
    idTerm: 'Paparan Penyakit / Agen Biologis',
    enTerm: 'Communicable Disease / Biological Exposure',
    category: 'Biologis',
    exampleId: 'Gunakan APD lengkap saat melayani pasien infeksius.',
    exampleEn: 'Wear full PPE when serving infectious patients.'
  },
  {
    idTerm: 'Kontak Darah / Cairan Tubuh',
    enTerm: 'Blood / Body Fluid Exposure',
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
    idTerm: 'Paparan Bahan Kimia / Antiseptik / Debu Tinta',
    enTerm: 'Chemical / Antiseptic / Toner Dust Exposure',
    category: 'Kimia',
    exampleId: 'Pastikan ventilasi baik saat sterilisasi atau mencetak dokumen.',
    exampleEn: 'Ensure good ventilation during sterilization or document printing.'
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
  }
];
