import { IconEye, IconCheck, IconX } from '@tabler/icons-react';
import Link from 'next/link';

const recentAppointments = [
  {
    id: '1',
    patient: 'John Doe',
    doctor: 'Dr. Sarah Wijaya',
    service: 'Cardiology Consultation',
    date: '2024-12-17',
    time: '09:00',
    status: 'confirmed',
  },
  {
    id: '2',
    patient: 'Jane Smith',
    doctor: 'Dr. Budi Santoso',
    service: 'Neurology Check-up',
    date: '2024-12-17',
    time: '10:30',
    status: 'pending',
  },
  {
    id: '3',
    patient: 'Ahmad Ibrahim',
    doctor: 'Dr. Maya Putri',
    service: 'Pediatric Vaccination',
    date: '2024-12-17',
    time: '11:00',
    status: 'confirmed',
  },
  {
    id: '4',
    patient: 'Siti Rahayu',
    doctor: 'Dr. Ahmad Rizki',
    service: 'Orthopedic Consultation',
    date: '2024-12-17',
    time: '14:00',
    status: 'pending',
  },
  {
    id: '5',
    patient: 'Budi Hartono',
    doctor: 'Dr. Sarah Wijaya',
    service: 'Follow-up Cardiology',
    date: '2024-12-17',
    time: '15:30',
    status: 'cancelled',
  },
];

const statusStyles = {
  confirmed: 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400',
  pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400',
  cancelled: 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400',
};

export default function RecentAppointments() {
  return (
    <div className="bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700">
      <div className="flex items-center justify-between p-4 border-b border-neutral-200 dark:border-neutral-700">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
          Recent Appointments
        </h3>
        <Link
          href="/dashboard/appointments"
          className="text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400"
        >
          View All →
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-neutral-50 dark:bg-neutral-700/50">
              <th className="px-4 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase">
                Patient
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase">
                Doctor
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase hidden md:table-cell">
                Service
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase">
                Time
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase">
                Status
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200 dark:divide-neutral-700">
            {recentAppointments.map((appointment) => (
              <tr key={appointment.id} className="hover:bg-neutral-50 dark:hover:bg-neutral-700/50">
                <td className="px-4 py-3 text-sm font-medium text-neutral-900 dark:text-white">
                  {appointment.patient}
                </td>
                <td className="px-4 py-3 text-sm text-neutral-600 dark:text-neutral-400">
                  {appointment.doctor}
                </td>
                <td className="px-4 py-3 text-sm text-neutral-600 dark:text-neutral-400 hidden md:table-cell">
                  {appointment.service}
                </td>
                <td className="px-4 py-3 text-sm text-neutral-600 dark:text-neutral-400">
                  {appointment.time}
                </td>
                <td className="px-4 py-3">
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${statusStyles[appointment.status as keyof typeof statusStyles]}`}>
                    {appointment.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      className="p-1.5 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-700"
                      aria-label="View"
                    >
                      <IconEye className="w-4 h-4 text-neutral-500" />
                    </button>
                    {appointment.status === 'pending' && (
                      <>
                        <button
                          className="p-1.5 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/20"
                          aria-label="Confirm"
                        >
                          <IconCheck className="w-4 h-4 text-green-600" />
                        </button>
                        <button
                          className="p-1.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/20"
                          aria-label="Cancel"
                        >
                          <IconX className="w-4 h-4 text-red-600" />
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
