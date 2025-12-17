import { Service } from '@/types';

export const services: Service[] = [
  {
    id: 'srv-1',
    title: 'Kardiologi',
    description: 'Layanan kesehatan jantung komprehensif dengan teknologi terkini untuk diagnosis dan pengobatan penyakit kardiovaskular.',
    icon: '❤️',
    features: ['EKG', 'Ekokardiografi', 'Kateterisasi Jantung', 'Rehabilitasi Jantung'],
  },
  {
    id: 'srv-2',
    title: 'Neurologi',
    description: 'Penanganan gangguan sistem saraf termasuk stroke, epilepsi, dan penyakit neurodegeneratif.',
    icon: '🧠',
    features: ['EEG', 'MRI Otak', 'Terapi Stroke', 'Manajemen Nyeri'],
  },
  {
    id: 'srv-3',
    title: 'Pediatri',
    description: 'Perawatan kesehatan anak dari bayi hingga remaja dengan pendekatan ramah anak.',
    icon: '👶',
    features: ['Vaksinasi', 'Tumbuh Kembang', 'Nutrisi Anak', 'NICU'],
  },
  {
    id: 'srv-4',
    title: 'Ortopedi',
    description: 'Layanan kesehatan tulang dan sendi termasuk bedah ortopedi dan rehabilitasi.',
    icon: '🦴',
    features: ['Bedah Tulang', 'Artroskopi', 'Fisioterapi', 'Penggantian Sendi'],
  },
  {
    id: 'srv-5',
    title: 'Dermatologi',
    description: 'Perawatan kulit, rambut, dan kuku dengan layanan estetika dan dermatologi klinis.',
    icon: '✨',
    features: ['Perawatan Kulit', 'Laser Terapi', 'Bedah Kulit', 'Konsultasi Estetika'],
  },
  {
    id: 'srv-6',
    title: 'Oftalmologi',
    description: 'Layanan kesehatan mata lengkap dari pemeriksaan rutin hingga operasi katarak.',
    icon: '👁️',
    features: ['Pemeriksaan Mata', 'LASIK', 'Operasi Katarak', 'Glaukoma'],
  },
  {
    id: 'srv-7',
    title: 'Ginekologi',
    description: 'Kesehatan reproduksi wanita dan layanan kehamilan dengan fasilitas modern.',
    icon: '🌸',
    features: ['Pemeriksaan Kandungan', 'USG 4D', 'Persalinan', 'Program Kehamilan'],
  },
  {
    id: 'srv-8',
    title: 'Unit Gawat Darurat',
    description: 'Layanan darurat 24 jam dengan tim medis terlatih dan peralatan lengkap.',
    icon: '🚑',
    features: ['24 Jam', 'Trauma Center', 'ICU', 'Ambulans'],
  },
  {
    id: 'srv-9',
    title: 'Laboratorium',
    description: 'Pemeriksaan lab lengkap dengan hasil akurat dan cepat untuk diagnosis tepat.',
    icon: '🔬',
    features: ['Tes Darah', 'Tes Urine', 'PCR Test', 'Medical Check-up'],
  },
];
