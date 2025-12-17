'use client';

import { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Doctor } from '@/types';
import DoctorCard from './DoctorCard';
import AppointmentModal from '@/components/forms/AppointmentModal';

interface DoctorGridProps {
  doctors: Doctor[];
}

export default function DoctorGrid({ doctors }: DoctorGridProps) {
  const searchParams = useSearchParams();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  // Get filter values from URL
  const search = searchParams.get('search') || '';
  const specialty = searchParams.get('specialty') || '';
  const experience = searchParams.get('experience') || '';
  const availability = searchParams.get('availability') || '';
  const sort = searchParams.get('sort') || 'name';

  // Get today and tomorrow for availability filter
  const getDayName = (offset: number) => {
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const date = new Date();
    date.setDate(date.getDate() + offset);
    return days[date.getDay()];
  };

  const filteredAndSortedDoctors = useMemo(() => {
    let result = [...doctors];

    // Filter by search
    if (search) {
      const searchLower = search.toLowerCase();
      result = result.filter(
        (doctor) =>
          doctor.name.toLowerCase().includes(searchLower) ||
          doctor.specialty.toLowerCase().includes(searchLower)
      );
    }

    // Filter by specialty
    if (specialty) {
      result = result.filter((doctor) => doctor.specialty === specialty);
    }

    // Filter by experience
    if (experience) {
      const minExp = parseInt(experience);
      result = result.filter((doctor) => doctor.experience >= minExp);
    }

    // Filter by availability
    if (availability === 'today') {
      const today = getDayName(0);
      result = result.filter((doctor) => doctor.availability.includes(today));
    } else if (availability === 'tomorrow') {
      const tomorrow = getDayName(1);
      result = result.filter((doctor) => doctor.availability.includes(tomorrow));
    }

    // Sort
    result.sort((a, b) => {
      switch (sort) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'name-desc':
          return b.name.localeCompare(a.name);
        case 'experience':
          return b.experience - a.experience;
        case 'rating':
          return b.rating - a.rating;
        default:
          return 0;
      }
    });

    return result;
  }, [doctors, search, specialty, experience, availability, sort]);

  const handleBookAppointment = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setIsModalOpen(true);
  };

  if (filteredAndSortedDoctors.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-24 h-24 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center mx-auto mb-4">
          <span className="text-4xl">🔍</span>
        </div>
        <h3 className="text-xl font-semibold text-neutral-800 dark:text-white mb-2">
          No Doctors Found
        </h3>
        <p className="text-neutral-600 dark:text-neutral-400">
          Try adjusting your search or filter criteria.
        </p>
      </div>
    );
  }

  return (
    <>
      <p className="text-neutral-600 dark:text-neutral-400 mb-6">
        Showing {filteredAndSortedDoctors.length} doctor{filteredAndSortedDoctors.length !== 1 && 's'}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredAndSortedDoctors.map((doctor) => (
          <DoctorCard
            key={doctor.id}
            doctor={doctor}
            onBookAppointment={handleBookAppointment}
          />
        ))}
      </div>

      <AppointmentModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedDoctor(null);
        }}
        selectedDoctor={selectedDoctor}
      />
    </>
  );
}
