'use client';

import { useState } from 'react';
import { Star, Clock, Globe, Calendar, X, User } from 'lucide-react';
import { Doctor } from '@/types';

interface DoctorCardProps {
  doctor: Doctor;
  onBookAppointment?: (doctor: Doctor) => void;
}

// Doctor Profile Modal
function DoctorProfileModal({
  doctor,
  isOpen,
  onClose,
}: {
  doctor: Doctor;
  isOpen: boolean;
  onClose: () => void;
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
      <div
        className="relative w-full max-w-lg bg-white dark:bg-neutral-800 rounded-2xl shadow-2xl overflow-hidden animate-fadeIn"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative h-32 gradient-hero">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Avatar */}
        <div className="relative px-6 -mt-16">
          <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-primary-400 to-accent-400 border-4 border-white dark:border-neutral-800 shadow-xl flex items-center justify-center">
            <User className="w-16 h-16 text-white" />
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">
                {doctor.name}
              </h2>
              <p className="text-primary-600 dark:text-primary-400 font-medium">
                {doctor.specialty}
              </p>
            </div>
            <div className="flex items-center gap-1 px-2 py-1 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span className="text-sm font-semibold text-yellow-700 dark:text-yellow-400">
                {doctor.rating}
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3 text-neutral-600 dark:text-neutral-400">
              <Clock className="w-5 h-5 text-primary-500" />
              <span>{doctor.experience} years of experience</span>
            </div>
            <div className="flex items-center gap-3 text-neutral-600 dark:text-neutral-400">
              <Globe className="w-5 h-5 text-primary-500" />
              <span>{doctor.languages.join(', ')}</span>
            </div>
            <div className="flex items-center gap-3 text-neutral-600 dark:text-neutral-400">
              <Calendar className="w-5 h-5 text-primary-500" />
              <span>Available: {doctor.availability.join(', ')}</span>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-neutral-200 dark:border-neutral-700">
            <h3 className="text-sm font-semibold text-neutral-900 dark:text-white mb-2">
              Education
            </h3>
            <p className="text-neutral-600 dark:text-neutral-400">{doctor.education}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DoctorCard({ doctor, onBookAppointment }: DoctorCardProps) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Simulate online status based on current day
  const today = new Date().toLocaleDateString('id-ID', { weekday: 'long' });
  const todayMapped: Record<string, string> = {
    Senin: 'Senin',
    Selasa: 'Selasa',
    Rabu: 'Rabu',
    Kamis: 'Kamis',
    Jumat: 'Jumat',
    Sabtu: 'Sabtu',
    Minggu: 'Minggu',
  };
  const isOnline = doctor.availability.includes(todayMapped[today] || '');

  return (
    <>
      <div className="group bg-white dark:bg-neutral-800 rounded-2xl border border-neutral-200 dark:border-neutral-700 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
        {/* Header with Avatar */}
        <div className="relative p-6 pb-0">
          {/* Online Badge */}
          <div
            className={`absolute top-4 right-4 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
              isOnline
                ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                : 'bg-neutral-100 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-400'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                isOnline ? 'bg-green-500 animate-pulse' : 'bg-neutral-400'
              }`}
            />
            {isOnline ? 'Available' : 'Offline'}
          </div>

          {/* Avatar */}
          <div className="w-24 h-24 mx-auto rounded-2xl bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
            <User className="w-12 h-12 text-white" />
          </div>
        </div>

        {/* Info */}
        <div className="p-6 text-center">
          <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-1">
            {doctor.name}
          </h3>
          <p className="text-primary-600 dark:text-primary-400 text-sm font-medium mb-3">
            {doctor.specialty}
          </p>

          {/* Rating */}
          <div className="flex items-center justify-center gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(doctor.rating)
                    ? 'text-yellow-400 fill-yellow-400'
                    : 'text-neutral-300 dark:text-neutral-600'
                }`}
              />
            ))}
            <span className="text-sm text-neutral-600 dark:text-neutral-400 ml-1">
              ({doctor.rating})
            </span>
          </div>

          {/* Quick Info */}
          <div className="flex items-center justify-center gap-4 text-sm text-neutral-500 dark:text-neutral-400 mb-5">
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {doctor.experience}y
            </span>
            <span className="flex items-center gap-1">
              <Globe className="w-4 h-4" />
              {doctor.languages.length} lang
            </span>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <button
              onClick={() => setIsProfileOpen(true)}
              className="flex-1 px-4 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-600 text-neutral-700 dark:text-neutral-300 font-medium text-sm hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-colors"
            >
              View Profile
            </button>
            <button
              onClick={() => onBookAppointment?.(doctor)}
              className="flex-1 px-4 py-2.5 rounded-xl bg-primary-500 hover:bg-primary-600 text-white font-medium text-sm transition-colors"
            >
              Book
            </button>
          </div>
        </div>
      </div>

      {/* Profile Modal */}
      <DoctorProfileModal
        doctor={doctor}
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
      />
    </>
  );
}
