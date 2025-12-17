'use client';

import { useCallback, useEffect, useState, useTransition } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Search, SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { specialties } from '@/lib/data/doctors';

interface DoctorFiltersProps {
  onFilterChange?: () => void;
}

const experienceOptions = [
  { value: '', label: 'Any Experience' },
  { value: '5', label: '5+ Years' },
  { value: '10', label: '10+ Years' },
  { value: '15', label: '15+ Years' },
];

const sortOptions = [
  { value: 'name', label: 'Name (A-Z)' },
  { value: 'name-desc', label: 'Name (Z-A)' },
  { value: 'experience', label: 'Most Experienced' },
  { value: 'rating', label: 'Highest Rating' },
];

const availabilityOptions = [
  { value: '', label: 'Any Day' },
  { value: 'today', label: 'Available Today' },
  { value: 'tomorrow', label: 'Available Tomorrow' },
];

export default function DoctorFilters({ onFilterChange }: DoctorFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  // Get current values from URL
  const currentSearch = searchParams.get('search') || '';
  const currentSpecialty = searchParams.get('specialty') || '';
  const currentExperience = searchParams.get('experience') || '';
  const currentSort = searchParams.get('sort') || 'name';
  const currentAvailability = searchParams.get('availability') || '';

  // Local state for debounced search
  const [searchValue, setSearchValue] = useState(currentSearch);

  // Debounced search effect
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchValue !== currentSearch) {
        updateFilters({ search: searchValue });
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchValue]);

  // Sync local state with URL params
  useEffect(() => {
    setSearchValue(currentSearch);
  }, [currentSearch]);

  const updateFilters = useCallback(
    (newFilters: Record<string, string>) => {
      startTransition(() => {
        const params = new URLSearchParams(searchParams.toString());

        Object.entries(newFilters).forEach(([key, value]) => {
          if (value) {
            params.set(key, value);
          } else {
            params.delete(key);
          }
        });

        router.push(`/doctors?${params.toString()}`, { scroll: false });
        onFilterChange?.();
      });
    },
    [router, searchParams, onFilterChange]
  );

  const resetFilters = () => {
    setSearchValue('');
    startTransition(() => {
      router.push('/doctors', { scroll: false });
      onFilterChange?.();
    });
  };

  const hasActiveFilters =
    currentSearch || currentSpecialty || currentExperience || currentAvailability;

  return (
    <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-lg border border-neutral-200 dark:border-neutral-700 p-4 md:p-6 mb-8">
      {/* Search Bar */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
          <input
            type="text"
            placeholder="Search doctors by name or specialization..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-neutral-300 dark:border-neutral-600 bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
          />
          {searchValue && (
            <button
              onClick={() => {
                setSearchValue('');
                updateFilters({ search: '' });
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-neutral-200 dark:hover:bg-neutral-700"
            >
              <X className="w-4 h-4 text-neutral-500" />
            </button>
          )}
        </div>

        <button
          onClick={() => setIsFiltersOpen(!isFiltersOpen)}
          className={`flex items-center gap-2 px-4 py-3 rounded-xl border transition-all ${
            isFiltersOpen || hasActiveFilters
              ? 'bg-primary-50 dark:bg-primary-900/30 border-primary-300 dark:border-primary-700 text-primary-700 dark:text-primary-300'
              : 'border-neutral-300 dark:border-neutral-600 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-700'
          }`}
        >
          <SlidersHorizontal className="w-5 h-5" />
          <span className="font-medium">Filters</span>
          {hasActiveFilters && (
            <span className="w-5 h-5 rounded-full bg-primary-500 text-white text-xs flex items-center justify-center">
              {[currentSpecialty, currentExperience, currentAvailability].filter(Boolean).length}
            </span>
          )}
        </button>
      </div>

      {/* Filter Options */}
      {isFiltersOpen && (
        <div className="mt-6 pt-6 border-t border-neutral-200 dark:border-neutral-700 animate-fadeIn">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Specialization */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                Specialization
              </label>
              <div className="relative">
                <select
                  value={currentSpecialty}
                  onChange={(e) => updateFilters({ specialty: e.target.value })}
                  className="w-full appearance-none px-4 py-2.5 pr-10 rounded-lg border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  {specialties.map((specialty) => (
                    <option key={specialty} value={specialty === 'Semua Spesialisasi' ? '' : specialty}>
                      {specialty}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400 pointer-events-none" />
              </div>
            </div>

            {/* Availability */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                Availability
              </label>
              <div className="relative">
                <select
                  value={currentAvailability}
                  onChange={(e) => updateFilters({ availability: e.target.value })}
                  className="w-full appearance-none px-4 py-2.5 pr-10 rounded-lg border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  {availabilityOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400 pointer-events-none" />
              </div>
            </div>

            {/* Experience */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                Experience
              </label>
              <div className="relative">
                <select
                  value={currentExperience}
                  onChange={(e) => updateFilters({ experience: e.target.value })}
                  className="w-full appearance-none px-4 py-2.5 pr-10 rounded-lg border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  {experienceOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400 pointer-events-none" />
              </div>
            </div>

            {/* Sort By */}
            <div>
              <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                Sort By
              </label>
              <div className="relative">
                <select
                  value={currentSort}
                  onChange={(e) => updateFilters({ sort: e.target.value })}
                  className="w-full appearance-none px-4 py-2.5 pr-10 rounded-lg border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Reset Button */}
          {hasActiveFilters && (
            <div className="mt-4 flex justify-end">
              <button
                onClick={resetFilters}
                disabled={isPending}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors disabled:opacity-50"
              >
                <X className="w-4 h-4" />
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      )}

      {/* Loading indicator */}
      {isPending && (
        <div className="mt-4 flex items-center gap-2 text-sm text-primary-600 dark:text-primary-400">
          <div className="w-4 h-4 border-2 border-primary-600 border-t-transparent rounded-full animate-spin" />
          Updating results...
        </div>
      )}
    </div>
  );
}
