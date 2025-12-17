'use client';

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

// Sample data for charts
const appointmentData = [
  { name: 'Mon', appointments: 45, revenue: 12 },
  { name: 'Tue', appointments: 52, revenue: 15 },
  { name: 'Wed', appointments: 48, revenue: 13 },
  { name: 'Thu', appointments: 61, revenue: 18 },
  { name: 'Fri', appointments: 55, revenue: 16 },
  { name: 'Sat', appointments: 32, revenue: 10 },
  { name: 'Sun', appointments: 18, revenue: 5 },
];

const departmentData = [
  { name: 'Cardiology', value: 28, color: '#0077B6' },
  { name: 'Neurology', value: 22, color: '#2A9D8F' },
  { name: 'Pediatrics', value: 18, color: '#E9C46A' },
  { name: 'Orthopedics', value: 15, color: '#F4A261' },
  { name: 'Others', value: 17, color: '#94A3B8' },
];

export default function DashboardCharts() {
  return (
    <>
      {/* Appointments Trend */}
      <div className="bg-white dark:bg-neutral-800 rounded-xl p-6 border border-neutral-200 dark:border-neutral-700">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-4">
          Weekly Appointments
        </h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={appointmentData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
            <YAxis stroke="#94a3b8" fontSize={12} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
              }}
            />
            <Line
              type="monotone"
              dataKey="appointments"
              stroke="#0077B6"
              strokeWidth={2}
              dot={{ fill: '#0077B6', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Department Distribution */}
      <div className="bg-white dark:bg-neutral-800 rounded-xl p-6 border border-neutral-200 dark:border-neutral-700">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-4">
          Patients by Department
        </h3>
        <div className="flex items-center">
          <ResponsiveContainer width="50%" height={200}>
            <PieChart>
              <Pie
                data={departmentData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                dataKey="value"
              >
                {departmentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex-1 space-y-2">
            {departmentData.map((dept) => (
              <div key={dept.name} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: dept.color }}
                />
                <span className="text-sm text-neutral-600 dark:text-neutral-400">
                  {dept.name}
                </span>
                <span className="text-sm font-medium text-neutral-900 dark:text-white ml-auto">
                  {dept.value}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Revenue Chart */}
      <div className="bg-white dark:bg-neutral-800 rounded-xl p-6 border border-neutral-200 dark:border-neutral-700 lg:col-span-2">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-4">
          Weekly Revenue (Millions IDR)
        </h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={appointmentData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
            <YAxis stroke="#94a3b8" fontSize={12} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
              }}
            />
            <Bar dataKey="revenue" fill="#2A9D8F" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </>
  );
}
