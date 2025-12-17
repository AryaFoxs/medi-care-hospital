'use client';

import Link from 'next/link';
import {
  Heart,
  Award,
  Users,
  Building2,
  Target,
  Eye,
  Sparkles,
  Shield,
  Lightbulb,
  Handshake,
  ArrowRight,
} from 'lucide-react';

// Stats Data
const stats = [
  { value: '1999', label: 'Tahun Berdiri', icon: Building2 },
  { value: '50+', label: 'Dokter Spesialis', icon: Users },
  { value: '15+', label: 'Departemen', icon: Award },
  { value: '10K+', label: 'Pasien Per Tahun', icon: Heart },
];

// Values Data
const values = [
  {
    icon: Shield,
    title: 'Integritas',
    description: 'Menjunjung tinggi kejujuran dan etika dalam setiap pelayanan.',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: Sparkles,
    title: 'Keunggulan',
    description: 'Berkomitmen memberikan standar pelayanan tertinggi.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Handshake,
    title: 'Kepedulian',
    description: 'Mengutamakan kesejahteraan pasien di atas segalanya.',
    color: 'from-pink-500 to-rose-500',
  },
  {
    icon: Lightbulb,
    title: 'Inovasi',
    description: 'Terus berinovasi dengan teknologi medis terkini.',
    color: 'from-amber-500 to-orange-500',
  },
];

// Milestones Data
const milestones = [
  { year: '1999', event: 'MediCare Hospital didirikan dengan 50 tempat tidur' },
  { year: '2005', event: 'Membuka Unit Kardiovaskular pertama' },
  { year: '2010', event: 'Ekspansi dengan gedung baru dan 200 tempat tidur' },
  { year: '2015', event: 'Mendapat akreditasi internasional JCI' },
  { year: '2020', event: 'Meluncurkan layanan telemedicine' },
  { year: '2024', event: 'Melayani lebih dari 10.000 pasien per tahun' },
];

export default function AboutPage() {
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
              Tentang Kami
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Komitmen Kami untuk{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-300 to-accent-400">
                Kesehatan
              </span>{' '}
              Anda
            </h1>
            <p className="text-lg text-white/80">
              Selama lebih dari 25 tahun, MediCare Hospital telah menjadi mitra
              terpercaya dalam menjaga kesehatan masyarakat Indonesia.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="text-center">
                  <div className="w-14 h-14 rounded-xl bg-primary-100 dark:bg-primary-900/50 flex items-center justify-center mx-auto mb-3">
                    <Icon className="w-7 h-7 text-primary-600 dark:text-primary-400" />
                  </div>
                  <p className="text-3xl font-bold text-primary-600 dark:text-primary-400">{stat.value}</p>
                  <p className="text-neutral-600 dark:text-neutral-400 mt-1">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-neutral-50 dark:bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Vision */}
            <div className="p-8 rounded-2xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 shadow-sm">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center mb-6">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">Visi Kami</h2>
              <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Menjadi rumah sakit pilihan utama masyarakat dengan memberikan
                pelayanan kesehatan yang berkualitas, inovatif, dan terjangkau,
                serta menjadi pusat keunggulan medis di Indonesia.
              </p>
            </div>

            {/* Mission */}
            <div className="p-8 rounded-2xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 shadow-sm">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent-500 to-accent-600 flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">Misi Kami</h2>
              <ul className="space-y-3 text-neutral-600 dark:text-neutral-400">
                {[
                  'Memberikan pelayanan kesehatan yang prima dan berorientasi pada pasien',
                  'Mengembangkan sumber daya manusia yang kompeten dan profesional',
                  'Menerapkan teknologi kesehatan terkini dengan standar internasional',
                  'Membangun kemitraan yang kuat dengan masyarakat dan institusi kesehatan',
                ].map((item, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="w-5 h-5 rounded-full bg-accent-100 dark:bg-accent-900/50 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="w-2 h-2 rounded-full bg-accent-500" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-white dark:bg-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent-100 dark:bg-accent-900/50 text-accent-700 dark:text-accent-300 text-sm font-medium mb-4">
              Nilai-Nilai Kami
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white">
              Fondasi Pelayanan Kami
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div key={value.title} className="p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-center hover:shadow-lg transition-shadow">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${value.color} flex items-center justify-center mx-auto mb-4`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">
                    {value.title}
                  </h3>
                  <p className="text-neutral-600 dark:text-neutral-400 text-sm">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-neutral-50 dark:bg-neutral-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary-100 dark:bg-primary-900/50 text-primary-700 dark:text-primary-300 text-sm font-medium mb-4">
              Perjalanan Kami
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white">
              Milestone MediCare Hospital
            </h2>
          </div>
          <div className="relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary-200 dark:bg-primary-800 md:-translate-x-1/2" />
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div
                  key={milestone.year}
                  className={`relative flex items-center gap-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-primary-500 border-4 border-white dark:border-neutral-900 md:-translate-x-1/2 z-10" />
                  <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                    <div className="p-4 rounded-xl bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 shadow-sm">
                      <span className="inline-block px-3 py-1 rounded-full bg-primary-100 dark:bg-primary-900/50 text-primary-700 dark:text-primary-300 text-sm font-medium mb-2">
                        {milestone.year}
                      </span>
                      <p className="text-neutral-700 dark:text-neutral-300">{milestone.event}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Mari Wujudkan Kesehatan Bersama
          </h2>
          <p className="text-lg text-white/80 mb-8">
            Hubungi kami untuk konsultasi dan informasi lebih lanjut tentang layanan kami.
          </p>
          <Link href="/contact" className="btn bg-white text-primary-700 hover:bg-neutral-100 shadow-lg">
            Hubungi Kami
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
}
