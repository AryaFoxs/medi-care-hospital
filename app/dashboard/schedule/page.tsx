'use client';

import { useState, useMemo } from 'react';
import { Calendar, momentLocalizer, Views } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';

const localizer = momentLocalizer(moment);

// Mock events/appointments
const mockEvents = [
  {
    id: 1,
    title: 'John Doe - Cardiology',
    start: new Date(2024, 11, 17, 9, 0),
    end: new Date(2024, 11, 17, 9, 30),
    doctor: 'Dr. Sarah Wijaya',
    status: 'confirmed',
  },
  {
    id: 2,
    title: 'Jane Smith - Neurology',
    start: new Date(2024, 11, 17, 10, 30),
    end: new Date(2024, 11, 17, 11, 0),
    doctor: 'Dr. Budi Santoso',
    status: 'pending',
  },
  {
    id: 3,
    title: 'Ahmad Ibrahim - Pediatrics',
    start: new Date(2024, 11, 17, 14, 0),
    end: new Date(2024, 11, 17, 14, 30),
    doctor: 'Dr. Maya Putri',
    status: 'confirmed',
  },
  {
    id: 4,
    title: 'Siti Rahayu - Orthopedics',
    start: new Date(2024, 11, 18, 9, 0),
    end: new Date(2024, 11, 18, 9, 30),
    doctor: 'Dr. Ahmad Rizki',
    status: 'confirmed',
  },
  {
    id: 5,
    title: 'Budi Hartono - Cardiology',
    start: new Date(2024, 11, 18, 11, 0),
    end: new Date(2024, 11, 18, 11, 30),
    doctor: 'Dr. Sarah Wijaya',
    status: 'pending',
  },
];

const eventStyleGetter = (event: (typeof mockEvents)[0]) => {
  let backgroundColor = '#0077B6'; // primary
  if (event.status === 'pending') {
    backgroundColor = '#F59E0B'; // yellow
  } else if (event.status === 'cancelled') {
    backgroundColor = '#EF4444'; // red
  }
  return {
    style: {
      backgroundColor,
      borderRadius: '8px',
      border: 'none',
      color: 'white',
      fontSize: '12px',
      padding: '2px 6px',
    },
  };
};

export default function SchedulePage() {
  const [view, setView] = useState<(typeof Views)[keyof typeof Views]>(Views.WEEK);
  const [date, setDate] = useState(new Date());

  const { defaultDate } = useMemo(() => ({
    defaultDate: new Date(),
  }), []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">Schedule</h1>
          <p className="text-neutral-600 dark:text-neutral-400">View and manage appointment calendar</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setView(Views.DAY)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium ${
              view === Views.DAY ? 'bg-primary-500 text-white' : 'bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-600'
            }`}
          >
            Day
          </button>
          <button
            onClick={() => setView(Views.WEEK)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium ${
              view === Views.WEEK ? 'bg-primary-500 text-white' : 'bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-600'
            }`}
          >
            Week
          </button>
          <button
            onClick={() => setView(Views.MONTH)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium ${
              view === Views.MONTH ? 'bg-primary-500 text-white' : 'bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-600'
            }`}
          >
            Month
          </button>
        </div>
      </div>

      {/* Calendar */}
      <div className="bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 p-4">
        <div className="h-[600px]">
          <Calendar
            localizer={localizer}
            events={mockEvents}
            startAccessor="start"
            endAccessor="end"
            view={view}
            onView={(newView) => setView(newView)}
            date={date}
            onNavigate={(newDate) => setDate(newDate)}
            defaultDate={defaultDate}
            eventPropGetter={eventStyleGetter}
            views={[Views.DAY, Views.WEEK, Views.MONTH]}
            step={30}
            timeslots={2}
            min={new Date(2024, 0, 1, 7, 0)}
            max={new Date(2024, 0, 1, 20, 0)}
            style={{ height: '100%' }}
          />
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-6 bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 p-4">
        <span className="text-sm text-neutral-500">Legend:</span>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-primary-500" />
          <span className="text-sm">Confirmed</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <span className="text-sm">Pending</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <span className="text-sm">Cancelled</span>
        </div>
      </div>
    </div>
  );
}
