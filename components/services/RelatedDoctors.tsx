'use client';

import { useState, useEffect } from 'react';
import { IconUser, IconStar, IconCalendar } from '@tabler/icons-react';
import { useAppointmentStore } from '@/lib/stores/appointmentStore';

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  experience: number;
}

interface RelatedDoctorsProps {
  specialties: string[];
}

export default function RelatedDoctors({ specialties }: RelatedDoctorsProps) {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { openModal, updateFormData } = useAppointmentStore();

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const params = new URLSearchParams();
        if (specialties.length > 0) {
          params.set('specialty', specialties[0]);
        }
        const response = await fetch(`/api/doctors?${params.toString()}`);
        const data = await response.json();
        setDoctors(data.slice(0, 4)); // Limit to 4 doctors
      } catch (error) {
        console.error('Failed to fetch doctors:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDoctors();
  }, [specialties]);

  const handleBookAppointment = (doctor: Doctor) => {
    updateFormData({
      doctorId: doctor.id,
      doctorName: doctor.name,
      specialty: doctor.specialty,
    });
    openModal();
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="animate-pulse flex items-center gap-4 p-4 bg-neutral-100 dark:bg-neutral-800 rounded-xl">
            <div className="w-14 h-14 bg-neutral-200 dark:bg-neutral-700 rounded-full" />
            <div className="flex-1">
              <div className="h-4 w-32 bg-neutral-200 dark:bg-neutral-700 rounded mb-2" />
              <div className="h-3 w-24 bg-neutral-200 dark:bg-neutral-700 rounded" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (doctors.length === 0) {
    return (
      <p className="text-neutral-500 dark:text-neutral-400 text-center py-4">
        No specialists available at the moment.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {doctors.map((doctor) => (
        <div
          key={doctor.id}
          className="flex items-center gap-4 p-4 bg-neutral-50 dark:bg-neutral-800/50 rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors group"
        >
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center flex-shrink-0">
            <IconUser className="w-7 h-7 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-neutral-900 dark:text-white truncate">
              {doctor.name}
            </h4>
            <p className="text-sm text-primary-600 dark:text-primary-400">
              {doctor.specialty}
            </p>
            <div className="flex items-center gap-3 mt-1 text-xs text-neutral-500 dark:text-neutral-400">
              <span className="flex items-center gap-1">
                <IconStar className="w-3 h-3 text-yellow-500" />
                {doctor.rating}
              </span>
              <span>{doctor.experience}y exp</span>
            </div>
          </div>
          <button
            onClick={() => handleBookAppointment(doctor)}
            className="p-2 rounded-lg bg-primary-500 text-white opacity-0 group-hover:opacity-100 transition-opacity"
            aria-label={`Book appointment with ${doctor.name}`}
          >
            <IconCalendar className="w-5 h-5" />
          </button>
        </div>
      ))}
    </div>
  );
}
