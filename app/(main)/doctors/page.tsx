import { Suspense } from 'react';
import { Metadata } from 'next';
import { Stethoscope } from 'lucide-react';
import { doctors } from '@/lib/data/doctors';
import DoctorFilters from '@/components/doctors/DoctorFilters';
import DoctorGrid from '@/components/doctors/DoctorGrid';
import { DoctorGridSkeleton } from '@/components/doctors/DoctorCardSkeleton';

export const metadata: Metadata = {
  title: 'Our Doctors',
  description:
    'Meet our team of expert doctors and medical specialists. Find the right doctor for your healthcare needs at MediCare Hospital.',
};

export default async function DoctorsPage() {
  // Server-side data fetching (could be from API or database)
  const doctorsData = doctors;

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 dark:from-primary-800 dark:via-primary-900 dark:to-neutral-900" />
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
              backgroundSize: '32px 32px',
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
              <Stethoscope className="w-4 h-4" />
              <span className="text-sm font-medium">Expert Medical Team</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Our Medical{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-300 to-accent-400">
                Experts
              </span>
            </h1>
            <p className="text-lg text-white/80">
              Our team of highly qualified doctors and specialists are committed to providing
              exceptional healthcare services with compassion and expertise.
            </p>
          </div>
        </div>
      </section>

      {/* Filters and Doctors Grid */}
      <section className="py-12 bg-neutral-50 dark:bg-neutral-900 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filters */}
          <Suspense fallback={<div className="h-24 bg-neutral-200 dark:bg-neutral-800 rounded-2xl animate-pulse mb-8" />}>
            <DoctorFilters />
          </Suspense>

          {/* Doctor Grid */}
          <Suspense fallback={<DoctorGridSkeleton />}>
            <DoctorGrid doctors={doctorsData} />
          </Suspense>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white dark:bg-neutral-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 dark:text-white mb-4">
            Can&apos;t Find the Right Specialist?
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 mb-6">
            Contact us and our team will help you find the best doctor for your needs.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white font-medium rounded-xl transition-colors"
          >
            Contact Us
          </a>
        </div>
      </section>
    </>
  );
}
