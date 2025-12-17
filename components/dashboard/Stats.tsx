import {
  IconCalendarEvent,
  IconUsers,
  IconStethoscope,
  IconCash,
  IconTrendingUp,
  IconTrendingDown,
} from '@tabler/icons-react';

const stats = [
  {
    label: 'Total Appointments',
    value: '156',
    change: '+12%',
    trend: 'up',
    icon: IconCalendarEvent,
    color: 'primary',
  },
  {
    label: 'Patients Today',
    value: '48',
    change: '+5%',
    trend: 'up',
    icon: IconUsers,
    color: 'accent',
  },
  {
    label: 'Available Doctors',
    value: '12',
    change: '0',
    trend: 'neutral',
    icon: IconStethoscope,
    color: 'info',
  },
  {
    label: 'Revenue (MTD)',
    value: 'Rp 2.4M',
    change: '+18%',
    trend: 'up',
    icon: IconCash,
    color: 'success',
  },
];

const colorStyles: Record<string, { bg: string; icon: string }> = {
  primary: {
    bg: 'bg-primary-50 dark:bg-primary-900/20',
    icon: 'text-primary-500',
  },
  accent: {
    bg: 'bg-accent-50 dark:bg-accent-900/20',
    icon: 'text-accent-500',
  },
  info: {
    bg: 'bg-blue-50 dark:bg-blue-900/20',
    icon: 'text-blue-500',
  },
  success: {
    bg: 'bg-green-50 dark:bg-green-900/20',
    icon: 'text-green-500',
  },
};

export default function DashboardStats() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        const colors = colorStyles[stat.color];
        
        return (
          <div
            key={stat.label}
            className="bg-white dark:bg-neutral-800 rounded-xl p-5 border border-neutral-200 dark:border-neutral-700"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">{stat.label}</p>
                <p className="text-2xl font-bold text-neutral-900 dark:text-white mt-1">
                  {stat.value}
                </p>
              </div>
              <div className={`w-10 h-10 rounded-lg ${colors.bg} flex items-center justify-center`}>
                <Icon className={`w-5 h-5 ${colors.icon}`} />
              </div>
            </div>
            <div className="flex items-center gap-1 mt-3">
              {stat.trend === 'up' ? (
                <IconTrendingUp className="w-4 h-4 text-green-500" />
              ) : stat.trend === 'down' ? (
                <IconTrendingDown className="w-4 h-4 text-red-500" />
              ) : null}
              <span className={`text-sm ${
                stat.trend === 'up' ? 'text-green-600' : stat.trend === 'down' ? 'text-red-600' : 'text-neutral-500'
              }`}>
                {stat.change}
              </span>
              <span className="text-xs text-neutral-400">vs last month</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
