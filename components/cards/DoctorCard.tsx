import { Doctor } from '@/types';

interface DoctorCardProps {
  doctor: Doctor;
  onBookAppointment?: (doctor: Doctor) => void;
}

export default function DoctorCard({ doctor, onBookAppointment }: DoctorCardProps) {
  return (
    <div className="card p-6 group">
      {/* Doctor Image */}
      <div className="relative mb-4 overflow-hidden rounded-xl">
        <div className="w-full aspect-square bg-gradient-to-br from-primary-100 to-accent-100 flex items-center justify-center">
          <span className="text-6xl text-primary-400 group-hover:scale-110 transition-transform">
            👨‍⚕️
          </span>
        </div>
        <div className="absolute top-3 right-3 badge badge-accent">
          ⭐ {doctor.rating}
        </div>
      </div>

      {/* Doctor Info */}
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-neutral-800 mb-1">
          {doctor.name}
        </h3>
        <p className="text-primary-600 font-medium text-sm mb-2">
          {doctor.specialty}
        </p>
        <div className="flex items-center gap-4 text-sm text-neutral-500">
          <span className="flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {doctor.experience} tahun
          </span>
          <span className="flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
            </svg>
            {doctor.languages.slice(0, 2).join(', ')}
          </span>
        </div>
      </div>

      {/* Availability */}
      <div className="mb-4">
        <p className="text-xs text-neutral-500 mb-2">Jadwal Praktik:</p>
        <div className="flex flex-wrap gap-1">
          {doctor.availability.slice(0, 3).map((day) => (
            <span key={day} className="badge badge-primary text-xs">
              {day}
            </span>
          ))}
          {doctor.availability.length > 3 && (
            <span className="text-xs text-neutral-500">
              +{doctor.availability.length - 3}
            </span>
          )}
        </div>
      </div>

      {/* Action Button */}
      <button
        onClick={() => onBookAppointment?.(doctor)}
        className="w-full btn btn-primary text-sm"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        Buat Janji
      </button>
    </div>
  );
}
