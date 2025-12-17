'use client';

import { useState } from 'react';
import { IconSearch, IconFilter, IconDownload, IconPlus, IconCheck, IconX, IconEye } from '@tabler/icons-react';

// Mock appointments data
const mockAppointments = [
  { id: '1', patient: 'John Doe', email: 'john@email.com', phone: '081234567890', doctor: 'Dr. Sarah Wijaya', service: 'Cardiology', date: '2024-12-17', time: '09:00', status: 'confirmed' },
  { id: '2', patient: 'Jane Smith', email: 'jane@email.com', phone: '081234567891', doctor: 'Dr. Budi Santoso', service: 'Neurology', date: '2024-12-17', time: '10:30', status: 'pending' },
  { id: '3', patient: 'Ahmad Ibrahim', email: 'ahmad@email.com', phone: '081234567892', doctor: 'Dr. Maya Putri', service: 'Pediatrics', date: '2024-12-17', time: '11:00', status: 'confirmed' },
  { id: '4', patient: 'Siti Rahayu', email: 'siti@email.com', phone: '081234567893', doctor: 'Dr. Ahmad Rizki', service: 'Orthopedics', date: '2024-12-17', time: '14:00', status: 'pending' },
  { id: '5', patient: 'Budi Hartono', email: 'budi@email.com', phone: '081234567894', doctor: 'Dr. Sarah Wijaya', service: 'Cardiology', date: '2024-12-17', time: '15:30', status: 'cancelled' },
  { id: '6', patient: 'Dewi Lestari', email: 'dewi@email.com', phone: '081234567895', doctor: 'Dr. Rina Sari', service: 'Gynecology', date: '2024-12-18', time: '09:00', status: 'pending' },
  { id: '7', patient: 'Eko Prasetyo', email: 'eko@email.com', phone: '081234567896', doctor: 'Dr. Budi Santoso', service: 'Neurology', date: '2024-12-18', time: '10:00', status: 'confirmed' },
  { id: '8', patient: 'Fitri Handayani', email: 'fitri@email.com', phone: '081234567897', doctor: 'Dr. Maya Putri', service: 'Pediatrics', date: '2024-12-18', time: '11:30', status: 'cancelled' },
];

const statusStyles: Record<string, string> = {
  confirmed: 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400',
  pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400',
  cancelled: 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400',
};

const ITEMS_PER_PAGE = 5;

export default function AppointmentsPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);

  // Filter appointments
  const filteredAppointments = mockAppointments.filter((apt) => {
    const matchesSearch = 
      apt.patient.toLowerCase().includes(search.toLowerCase()) ||
      apt.doctor.toLowerCase().includes(search.toLowerCase()) ||
      apt.email.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || apt.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Pagination
  const totalPages = Math.ceil(filteredAppointments.length / ITEMS_PER_PAGE);
  const paginatedAppointments = filteredAppointments.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const exportToCSV = () => {
    const headers = ['Patient', 'Email', 'Phone', 'Doctor', 'Service', 'Date', 'Time', 'Status'];
    const rows = filteredAppointments.map(apt => 
      [apt.patient, apt.email, apt.phone, apt.doctor, apt.service, apt.date, apt.time, apt.status]
    );
    
    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'appointments.csv';
    a.click();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">Appointments</h1>
          <p className="text-neutral-600 dark:text-neutral-400">Manage patient appointments</p>
        </div>
        <button className="btn btn-primary">
          <IconPlus className="w-5 h-5" />
          New Appointment
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-neutral-800 rounded-xl p-4 border border-neutral-200 dark:border-neutral-700">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
            <input
              type="text"
              placeholder="Search patient, doctor, email..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white"
            />
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-2">
            <IconFilter className="w-5 h-5 text-neutral-400" />
            <select
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
              className="px-3 py-2.5 rounded-lg border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          {/* Export */}
          <button
            onClick={exportToCSV}
            className="btn btn-outline flex items-center gap-2"
          >
            <IconDownload className="w-5 h-5" />
            Export CSV
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-neutral-50 dark:bg-neutral-700/50">
                <th className="px-4 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase">Patient</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase hidden md:table-cell">Contact</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase">Doctor</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase hidden lg:table-cell">Service</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase">Date/Time</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase">Status</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 dark:divide-neutral-700">
              {paginatedAppointments.map((apt) => (
                <tr key={apt.id} className="hover:bg-neutral-50 dark:hover:bg-neutral-700/50">
                  <td className="px-4 py-3 text-sm font-medium text-neutral-900 dark:text-white">{apt.patient}</td>
                  <td className="px-4 py-3 text-sm text-neutral-600 dark:text-neutral-400 hidden md:table-cell">
                    <div>{apt.email}</div>
                    <div className="text-xs">{apt.phone}</div>
                  </td>
                  <td className="px-4 py-3 text-sm text-neutral-600 dark:text-neutral-400">{apt.doctor}</td>
                  <td className="px-4 py-3 text-sm text-neutral-600 dark:text-neutral-400 hidden lg:table-cell">{apt.service}</td>
                  <td className="px-4 py-3 text-sm text-neutral-600 dark:text-neutral-400">
                    <div>{apt.date}</div>
                    <div className="text-xs">{apt.time}</div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${statusStyles[apt.status]}`}>
                      {apt.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button className="p-1.5 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-700" aria-label="View">
                        <IconEye className="w-4 h-4 text-neutral-500" />
                      </button>
                      {apt.status === 'pending' && (
                        <>
                          <button className="p-1.5 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/20" aria-label="Confirm">
                            <IconCheck className="w-4 h-4 text-green-600" />
                          </button>
                          <button className="p-1.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/20" aria-label="Cancel">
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

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-neutral-200 dark:border-neutral-700">
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1} to {Math.min(currentPage * ITEMS_PER_PAGE, filteredAppointments.length)} of {filteredAppointments.length}
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1.5 rounded-lg border border-neutral-300 dark:border-neutral-600 text-sm disabled:opacity-50"
            >
              Previous
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-8 h-8 rounded-lg text-sm ${
                  page === currentPage
                    ? 'bg-primary-500 text-white'
                    : 'hover:bg-neutral-100 dark:hover:bg-neutral-700'
                }`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-1.5 rounded-lg border border-neutral-300 dark:border-neutral-600 text-sm disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
