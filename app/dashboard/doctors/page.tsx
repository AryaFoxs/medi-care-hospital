'use client';

import { useState } from 'react';
import { IconSearch, IconPlus, IconEdit, IconTrash, IconUser } from '@tabler/icons-react';
import { doctors } from '@/lib/data/doctors';

export default function DoctorsPage() {
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);

  const filteredDoctors = doctors.filter((doctor) =>
    doctor.name.toLowerCase().includes(search.toLowerCase()) ||
    doctor.specialty.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">Doctors</h1>
          <p className="text-neutral-600 dark:text-neutral-400">Manage doctor profiles and schedules</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="btn btn-primary"
        >
          <IconPlus className="w-5 h-5" />
          Add Doctor
        </button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
        <input
          type="text"
          placeholder="Search doctors..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white"
        />
      </div>

      {/* Doctors Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDoctors.map((doctor) => (
          <div
            key={doctor.id}
            className="bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 p-6"
          >
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center flex-shrink-0">
                <IconUser className="w-8 h-8 text-primary-500" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-neutral-900 dark:text-white truncate">
                  {doctor.name}
                </h3>
                <p className="text-sm text-primary-600 dark:text-primary-400">
                  {doctor.specialty}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs text-neutral-500">⭐ {doctor.rating}</span>
                  <span className="text-xs text-neutral-500">• {doctor.experience}y exp</span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-700">
              <p className="text-xs text-neutral-500 mb-2">Available:</p>
              <div className="flex flex-wrap gap-1">
                {doctor.availability.slice(0, 3).map((day) => (
                  <span
                    key={day}
                    className="px-2 py-0.5 text-xs bg-neutral-100 dark:bg-neutral-700 rounded-full"
                  >
                    {day}
                  </span>
                ))}
                {doctor.availability.length > 3 && (
                  <span className="px-2 py-0.5 text-xs bg-neutral-100 dark:bg-neutral-700 rounded-full">
                    +{doctor.availability.length - 3}
                  </span>
                )}
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <button className="flex-1 btn btn-outline text-sm py-2">
                <IconEdit className="w-4 h-4" />
                Edit
              </button>
              <button className="p-2 rounded-lg border border-red-500 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20">
                <IconTrash className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Doctor Modal (simplified placeholder) */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white dark:bg-neutral-800 rounded-2xl p-6 max-w-md w-full mx-4 shadow-xl">
            <h2 className="text-xl font-bold text-neutral-900 dark:text-white mb-4">
              Add New Doctor
            </h2>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                  Full Name
                </label>
                <input type="text" className="input" placeholder="Dr. Full Name" />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                  Specialty
                </label>
                <select className="input">
                  <option>Cardiology</option>
                  <option>Neurology</option>
                  <option>Pediatrics</option>
                  <option>Orthopedics</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                  Email
                </label>
                <input type="email" className="input" placeholder="doctor@medicare.co.id" />
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 btn btn-outline"
                >
                  Cancel
                </button>
                <button type="submit" className="flex-1 btn btn-primary">
                  Add Doctor
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
