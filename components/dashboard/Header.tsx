'use client';

import { useState } from 'react';
import { signOut } from 'next-auth/react';
import {
  IconBell,
  IconSearch,
  IconLogout,
  IconUser,
  IconMenu2,
} from '@tabler/icons-react';
import type { User } from '@/lib/auth';

interface HeaderProps {
  user: User;
}

export default function DashboardHeader({ user }: HeaderProps) {
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleSignOut = async () => {
    await signOut({ callbackUrl: '/login' });
  };

  return (
    <header className="h-16 bg-white dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700 flex items-center justify-between px-6">
      {/* Left side */}
      <div className="flex items-center gap-4">
        <button
          className="lg:hidden p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-700"
          aria-label="Toggle menu"
        >
          <IconMenu2 className="w-5 h-5 text-neutral-600 dark:text-neutral-400" />
        </button>
        
        {/* Search */}
        <div className="relative hidden sm:block">
          <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <input
            type="text"
            placeholder="Search..."
            className="pl-9 pr-4 py-2 w-64 bg-neutral-100 dark:bg-neutral-700 border-0 rounded-lg text-sm text-neutral-900 dark:text-white placeholder-neutral-400 focus:ring-2 focus:ring-primary-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3">
        {/* Notifications */}
        <button
          className="relative p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-700"
          aria-label="Notifications"
        >
          <IconBell className="w-5 h-5 text-neutral-600 dark:text-neutral-400" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        {/* User Menu */}
        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center gap-2 p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-700"
          >
            <div className="w-8 h-8 rounded-full bg-primary-500 flex items-center justify-center">
              <IconUser className="w-4 h-4 text-white" />
            </div>
            <span className="hidden md:block text-sm font-medium text-neutral-900 dark:text-white">
              {user.name}
            </span>
          </button>

          {/* Dropdown */}
          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-neutral-800 rounded-xl shadow-lg border border-neutral-200 dark:border-neutral-700 py-1 z-50">
              <div className="px-4 py-2 border-b border-neutral-200 dark:border-neutral-700">
                <p className="text-sm font-medium text-neutral-900 dark:text-white">{user.name}</p>
                <p className="text-xs text-neutral-500">{user.email}</p>
              </div>
              <button
                onClick={handleSignOut}
                className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
              >
                <IconLogout className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
