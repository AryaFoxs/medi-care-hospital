'use client';

import Link from 'next/link';
import {
  Heart,
  Brain,
  Baby,
  Bone,
  Eye,
  Stethoscope,
  Siren,
  Microscope,
  ArrowRight,
  Clock,
  Award,
  Users,
} from 'lucide-react';

// Services Data
const services = [
  {
    id: 'cardiology',
    title: 'Kardiologi',
    description: 'Perawatan jantung komprehensif dengan opsi diagnostik dan pengobatan canggih.',
    icon: Heart,
    color: 'from-red-500 to-pink-500',
  },
  {
    id: 'neurology',
    title: 'Neurologi',
    description: 'Penanganan ahli untuk kondisi otak dan sistem saraf.',
    icon: Brain,
    color: 'from-purple-500 to-indigo-500',
  },
  {
    id: 'pediatrics',
    title: 'Pediatri',
    description: 'Perawatan kesehatan khusus untuk bayi, anak-anak, dan remaja.',
    icon: Baby,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'orthopedics',
    title: 'Ortopedi',
    description: 'Penanganan kondisi tulang, sendi, dan muskuloskeletal.',
    icon: Bone,
    color: 'from-amber-500 to-orange-500',
  },
  {
    id: 'ophthalmology',
    title: 'Oftalmologi',
    description: 'Perawatan mata lengkap dari pemeriksaan rutin hingga operasi kompleks.',
    icon: Eye,
    color: 'from-teal-500 to-emerald-500',
  },
  {
    id: 'general',
    title: 'Umum',
    description: 'Layanan kesehatan primer untuk semua usia dengan pencegahan.',
    icon: Stethoscope,
    color: 'from-primary-500 to-primary-600',
  },
  {
    id: 'emergency',
    title: 'Unit Gawat Darurat',
    description: 'Layanan darurat 24 jam dengan tim medis terlatih dan peralatan lengkap.',
    icon: Siren,
    color: 'from-red-600 to-red-700',
  },
  {
    id: 'laboratory',
    title: 'Laboratorium',
    description: 'Layanan diagnostik laboratorium dengan hasil cepat dan akurat.',
    icon: Microscope,
    color: 'from-violet-500 to-purple-500',
  },
];

// Features
const features = [
  {
    icon: Microscope,
    title: 'Peralatan Modern',
    description: 'Menggunakan teknologi medis terkini untuk diagnosis dan pengobatan yang akurat.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Users,
    title: 'Tim Ahli',
    description: 'Dokter spesialis berpengalaman dengan sertifikasi nasional dan internasional.',
    color: 'from-purple-500 to-indigo-500',
  },
  {
    icon: Clock,
    title: 'Layanan 24 Jam',
    description: 'Unit Gawat Darurat dan layanan emergency tersedia sepanjang waktu.',
    color: 'from-amber-500 to-orange-500',
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 dark:from-primary-800 dark:via-primary-900 dark:to-neutral-900" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '32px 32px',
          }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto text-white">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm font-medium mb-6">
              Layanan Kami
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Layanan Kesehatan{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-300 to-accent-400">
                Komprehensif
              </span>
            </h1>
            <p className="text-lg text-white/80">
              Kami menyediakan berbagai layanan medis dengan fasilitas modern dan
              tim dokter spesialis berpengalaman.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white dark:bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <Link
                  key={service.id}
                  href={`/services/${service.id}`}
                  className="group p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-800 hover:bg-white dark:hover:bg-neutral-700 border border-neutral-200 dark:border-neutral-700 hover:border-primary-300 dark:hover:border-primary-600 shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-neutral-600 dark:text-neutral-400 text-sm mb-4">
                    {service.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-primary-600 dark:text-primary-400 text-sm font-medium group-hover:gap-2 transition-all">
                    Lihat Detail
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-neutral-50 dark:bg-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent-100 dark:bg-accent-900/50 text-accent-700 dark:text-accent-300 text-sm font-medium mb-4">
              Keunggulan
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white">
              Mengapa Memilih Layanan Kami?
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="text-center p-6 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 shadow-sm">
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mx-auto mb-6`}>
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-neutral-600 dark:text-neutral-400">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Insurance Partners */}
      <section className="py-12 bg-white dark:bg-neutral-900 border-y border-neutral-200 dark:border-neutral-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Award className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                <span className="text-sm font-medium text-primary-600 dark:text-primary-400">Terakreditasi</span>
              </div>
              <h3 className="text-xl font-bold text-neutral-900 dark:text-white">
                Bekerja sama dengan berbagai asuransi kesehatan
              </h3>
            </div>
            <div className="flex items-center gap-6 text-neutral-400">
              <span className="text-lg font-semibold">BPJS</span>
              <span className="text-lg font-semibold">Prudential</span>
              <span className="text-lg font-semibold">AXA</span>
              <span className="text-lg font-semibold">Allianz</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Butuh Bantuan Medis?
          </h2>
          <p className="text-lg text-white/80 mb-8">
            Tim kami siap membantu Anda 24/7. Hubungi kami atau buat janji temu sekarang.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/schedule" className="btn bg-white text-primary-700 hover:bg-neutral-100 shadow-lg">
              Buat Janji Temu
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/contact" className="btn bg-white/10 text-white border border-white/20 hover:bg-white/20">
              Hubungi Kami
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
