import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { Suspense } from 'react';
import DashboardStats from '@/components/dashboard/Stats';
import DashboardCharts from '@/components/dashboard/Charts';
import RecentAppointments from '@/components/dashboard/RecentAppointments';

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user) {
    redirect('/login');
  }

  const userName = session.user.name || 'User';

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div>
        <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">
          Selamat Datang, {userName}
        </h1>
        <p className="text-neutral-600 dark:text-neutral-400">
          Berikut ringkasan aktivitas rumah sakit hari ini.
        </p>
      </div>

      {/* Stats Cards */}
      <Suspense fallback={<StatsPlaceholder />}>
        <DashboardStats />
      </Suspense>

      {/* Charts Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Suspense fallback={<ChartPlaceholder />}>
          <DashboardCharts />
        </Suspense>
      </div>

      {/* Recent Appointments */}
      <Suspense fallback={<TablePlaceholder />}>
        <RecentAppointments />
      </Suspense>
    </div>
  );
}

function StatsPlaceholder() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="h-32 bg-white dark:bg-neutral-800 rounded-xl animate-pulse" />
      ))}
    </div>
  );
}

function ChartPlaceholder() {
  return (
    <div className="h-80 bg-white dark:bg-neutral-800 rounded-xl animate-pulse" />
  );
}

function TablePlaceholder() {
  return (
    <div className="h-96 bg-white dark:bg-neutral-800 rounded-xl animate-pulse" />
  );
}
