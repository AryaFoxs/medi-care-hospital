import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { rateLimit, getClientIP, rateLimitConfigs } from '@/lib/rateLimit';
import type { ApiResponse, Appointment } from '@/types';
import { revalidateTag } from 'next/cache';

export const dynamic = 'force-dynamic';

// Mock database storage (in-memory for development)
const appointmentsDb: Appointment[] = [];

// Validation schema
const createAppointmentSchema = z.object({
  patientName: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().min(10).max(15),
  complaint: z.string().optional(),
  dateTime: z.string().datetime(),
  doctorId: z.string().min(1),
  serviceId: z.string().optional(),
  isNewPatient: z.boolean().optional().default(true),
});

export async function POST(request: NextRequest) {
  // Strict rate limiting for appointments
  const clientIP = getClientIP(request.headers);
  const rateLimitResult = rateLimit(`appointments:${clientIP}`, rateLimitConfigs.appointments);
  
  if (!rateLimitResult.success) {
    return NextResponse.json<ApiResponse>(
      { 
        success: false, 
        error: 'Too many appointment requests. Please wait before trying again.',
      },
      { 
        status: 429,
        headers: {
          'Retry-After': Math.ceil(rateLimitResult.resetIn / 1000).toString(),
        }
      }
    );
  }

  try {
    const body = await request.json();
    
    // Validate request body
    const validationResult = createAppointmentSchema.safeParse(body);
    
    if (!validationResult.success) {
      return NextResponse.json<ApiResponse>(
        { 
          success: false, 
          error: 'Validation failed',
          data: validationResult.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = validationResult.data;

    // Check for duplicate appointments (same email, doctor, and time)
    const existingAppointment = appointmentsDb.find(
      (apt) =>
        apt.email === data.email &&
        apt.doctorId === data.doctorId &&
        new Date(apt.dateTime).getTime() === new Date(data.dateTime).getTime()
    );

    if (existingAppointment) {
      return NextResponse.json<ApiResponse>(
        { success: false, error: 'You already have an appointment at this time.' },
        { status: 409 }
      );
    }

    // Create appointment
    const appointment: Appointment = {
      id: `APT-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      patientName: data.patientName,
      email: data.email,
      phone: data.phone,
      complaint: data.complaint || undefined,
      dateTime: new Date(data.dateTime),
      doctorId: data.doctorId,
      serviceId: data.serviceId || undefined,
      isNewPatient: data.isNewPatient,
      status: 'PENDING',
      confirmationSent: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Save to mock database
    appointmentsDb.push(appointment);

    // Revalidate appointments cache
    revalidateTag('appointments', 'max');

    return NextResponse.json<ApiResponse<Appointment>>(
      {
        success: true,
        message: 'Appointment created successfully',
        data: appointment,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating appointment:', error);
    return NextResponse.json<ApiResponse>(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// GET appointments (for admin use)
export async function GET(request: NextRequest) {
  const clientIP = getClientIP(request.headers);
  const rateLimitResult = rateLimit(`appointments-list:${clientIP}`, rateLimitConfigs.default);
  
  if (!rateLimitResult.success) {
    return NextResponse.json<ApiResponse>(
      { success: false, error: 'Too many requests.' },
      { status: 429 }
    );
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status');
  const doctorId = searchParams.get('doctorId');
  const email = searchParams.get('email');
  const date = searchParams.get('date');

  let filtered = [...appointmentsDb];

  if (status) {
    filtered = filtered.filter((apt) => apt.status === status);
  }

  if (doctorId) {
    filtered = filtered.filter((apt) => apt.doctorId === doctorId);
  }

  if (email) {
    filtered = filtered.filter((apt) => apt.email === email);
  }

  if (date) {
    const targetDate = new Date(date).toDateString();
    filtered = filtered.filter(
      (apt) => new Date(apt.dateTime).toDateString() === targetDate
    );
  }

  return NextResponse.json({
    success: true,
    data: filtered,
    total: filtered.length,
  });
}
