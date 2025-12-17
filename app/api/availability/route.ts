import { NextRequest, NextResponse } from 'next/server';
import { doctors } from '@/lib/data/doctors';
import { rateLimit, getClientIP, rateLimitConfigs } from '@/lib/rateLimit';
import type { ApiResponse, AvailabilityResponse, AvailabilitySlot } from '@/types';

export const dynamic = 'force-dynamic';

// Mock booked appointments (in real app, fetch from database)
const bookedSlots: Record<string, string[]> = {};

// Available time slots template
const timeSlots = [
  '08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30',
];

export async function GET(request: NextRequest) {
  // Rate limiting for availability checks
  const clientIP = getClientIP(request.headers);
  const rateLimitResult = rateLimit(`availability:${clientIP}`, rateLimitConfigs.availability);
  
  if (!rateLimitResult.success) {
    return NextResponse.json<ApiResponse>(
      { success: false, error: 'Too many requests. Please try again later.' },
      { status: 429 }
    );
  }

  const { searchParams } = new URL(request.url);
  const doctorId = searchParams.get('doctorId');
  const date = searchParams.get('date');

  // Validate required parameters
  if (!doctorId || !date) {
    return NextResponse.json<ApiResponse>(
      { success: false, error: 'doctorId and date are required parameters' },
      { status: 400 }
    );
  }

  // Validate date format
  const dateObj = new Date(date);
  if (isNaN(dateObj.getTime())) {
    return NextResponse.json<ApiResponse>(
      { success: false, error: 'Invalid date format. Use YYYY-MM-DD' },
      { status: 400 }
    );
  }

  // Check if date is in the past
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (dateObj < today) {
    return NextResponse.json<ApiResponse>(
      { success: false, error: 'Cannot check availability for past dates' },
      { status: 400 }
    );
  }

  // Verify doctor exists
  const doctor = doctors.find((d) => d.id === doctorId);
  if (!doctor) {
    return NextResponse.json<ApiResponse>(
      { success: false, error: 'Doctor not found' },
      { status: 404 }
    );
  }

  // Check if doctor works on this day
  const dayOfWeek = dateObj.getDay();
  const dayNames = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const dayName = dayNames[dayOfWeek];
  
  const doctorWorks = doctor.availability?.includes(dayName) ?? true;
  
  if (!doctorWorks) {
    return NextResponse.json<ApiResponse<AvailabilityResponse>>({
      success: true,
      data: {
        doctorId,
        date,
        slots: [],
      },
      message: `Dr. ${doctor.name} does not work on ${dayName}`,
    });
  }

  // Get booked slots for this doctor on this date
  const bookingKey = `${doctorId}:${date}`;
  const booked = bookedSlots[bookingKey] || [];

  // Simulate some random booked slots for demo
  const randomBooked = timeSlots.filter(() => Math.random() < 0.2);

  // Generate availability slots
  const slots: AvailabilitySlot[] = timeSlots.map((time) => ({
    time,
    available: !booked.includes(time) && !randomBooked.includes(time),
  }));

  const response: AvailabilityResponse = {
    doctorId,
    date,
    slots,
  };

  return NextResponse.json<ApiResponse<AvailabilityResponse>>({
    success: true,
    data: response,
  }, {
    headers: {
      'Cache-Control': 'private, max-age=60',
    }
  });
}

// POST to book a slot (marks it as unavailable)
export async function POST(request: NextRequest) {
  const clientIP = getClientIP(request.headers);
  const rateLimitResult = rateLimit(`availability-book:${clientIP}`, rateLimitConfigs.strict);
  
  if (!rateLimitResult.success) {
    return NextResponse.json<ApiResponse>(
      { success: false, error: 'Too many requests.' },
      { status: 429 }
    );
  }

  try {
    const { doctorId, date, time } = await request.json();

    if (!doctorId || !date || !time) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: 'doctorId, date, and time are required' },
        { status: 400 }
      );
    }

    const bookingKey = `${doctorId}:${date}`;
    
    if (!bookedSlots[bookingKey]) {
      bookedSlots[bookingKey] = [];
    }

    if (bookedSlots[bookingKey].includes(time)) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: 'This time slot is already booked' },
        { status: 409 }
      );
    }

    bookedSlots[bookingKey].push(time);

    return NextResponse.json<ApiResponse>({
      success: true,
      message: 'Time slot reserved successfully',
    });
  } catch {
    return NextResponse.json<ApiResponse>(
      { success: false, error: 'Invalid request body' },
      { status: 400 }
    );
  }
}
