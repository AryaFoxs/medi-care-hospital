'use client';

import dynamic from 'next/dynamic';

// Dynamic import for heavy client component with no SSR
const AppointmentBooking = dynamic(
  () => import('@/components/AppointmentBooking'),
  { ssr: false }
);

export default function AppointmentWrapper() {
  return <AppointmentBooking />;
}
