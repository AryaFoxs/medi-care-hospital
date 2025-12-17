'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  IconLayoutDashboard,
  IconCalendarEvent,
  IconUsers,
  IconStethoscope,
  IconArticle,
  IconChartBar,
  IconSettings,
  IconHeartbeat,
  IconChevronLeft,
} from '@tabler/icons-react';
import { useState } from 'react';
import type { User, UserRole } from '@/lib/auth';

interface SidebarProps {
  user: User;
}

interface NavItem {
  href: string;
  label: string;
  icon: React.ElementType;
  roles: UserRole[];
}

const navItems: NavItem[] = [
  {
    href: '/dashboard',
    label: 'Dashboard',
    icon: IconLayoutDashboard,
    roles: ['admin', 'doctor', 'staff'],
  },
  {
    href: '/dashboard/appointments',
    label: 'Appointments',
    icon: IconCalendarEvent,
    roles: ['admin', 'doctor', 'staff'],
  },
  {
    href: '/dashboard/doctors',
    label: 'Doctors',
    icon: IconStethoscope,
    roles: ['admin'],
  },
  {
    href: '/dashboard/patients',
    label: 'Patients',
    icon: IconUsers,
    roles: ['admin', 'doctor', 'staff'],
  },
  {
    href: '/dashboard/schedule',
    label: 'Schedule',
    icon: IconCalendarEvent,
    roles: ['admin', 'doctor'],
  },
  {
    href: '/dashboard/blog',
    label: 'Blog',
    icon: IconArticle,
    roles: ['admin'],
  },
  {
    href: '/dashboard/analytics',
    label: 'Analytics',
    icon: IconChartBar,
    roles: ['admin'],
  },
  {
    href: '/dashboard/settings',
    label: 'Settings',
    icon: IconSettings,
    roles: ['admin'],
  },
];

export default function DashboardSidebar({ user }: SidebarProps) {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const filteredNavItems = navItems.filter((item) =>
    item.roles.includes(user.role)
  );

  return (
    <>
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 bg-white dark:bg-neutral-800 border-r border-neutral-200 dark:border-neutral-700 transition-all duration-300 ${
          isCollapsed ? 'w-20' : 'w-64'
        } hidden lg:block`}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-neutral-200 dark:border-neutral-700">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-primary-500 flex items-center justify-center">
              <IconHeartbeat className="w-6 h-6 text-white" />
            </div>
            {!isCollapsed && (
              <span className="font-bold text-lg text-neutral-900 dark:text-white">
                MediCare
              </span>
            )}
          </Link>
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1.5 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors"
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <IconChevronLeft
              className={`w-5 h-5 text-neutral-500 transition-transform ${
                isCollapsed ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-1">
          {filteredNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors ${
                  isActive
                    ? 'bg-primary-500 text-white'
                    : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-700'
                }`}
                title={isCollapsed ? item.label : undefined}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {!isCollapsed && <span className="font-medium">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* User Role Badge */}
        {!isCollapsed && (
          <div className="absolute bottom-4 left-4 right-4">
            <div className="p-3 bg-neutral-100 dark:bg-neutral-700 rounded-xl">
              <p className="text-xs text-neutral-500 dark:text-neutral-400">Logged in as</p>
              <p className="font-medium text-neutral-900 dark:text-white truncate">{user.name}</p>
              <span className={`inline-block mt-1 px-2 py-0.5 text-xs font-medium rounded-full ${
                user.role === 'admin'
                  ? 'bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-400'
                  : user.role === 'doctor'
                  ? 'bg-accent-100 text-accent-700 dark:bg-accent-900/30 dark:text-accent-400'
                  : 'bg-neutral-200 text-neutral-700 dark:bg-neutral-600 dark:text-neutral-300'
              }`}>
                {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
              </span>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
