'use server';

import { z } from 'zod';
import { revalidateTag } from 'next/cache';
import type { Appointment, AppointmentStatus } from '@/types';

// Mock database storage
const appointmentsDb: Appointment[] = [];

// Validation schema for appointment submission
const appointmentSchema = z.object({
  serviceId: z.string().min(1, 'Service is required'),
  serviceName: z.string().min(1, 'Service name is required'),
  doctorId: z.string().min(1, 'Doctor is required'),
  doctorName: z.string().min(1, 'Doctor name is required'),
  specialty: z.string().optional(),
  date: z.coerce.date(),
  time: z.string().min(1, 'Time slot is required'),
  patientName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone must be at least 10 digits'),
  complaint: z.string().min(10, 'Please describe your complaint').optional(),
  isNewPatient: z.boolean().optional().default(true),
});

export type AppointmentFormData = z.infer<typeof appointmentSchema>;

export interface SubmitAppointmentResult {
  success: boolean;
  message: string;
  appointmentId?: string;
  errors?: Record<string, string[]>;
}

/**
 * Submit a new appointment
 */
export async function submitAppointment(
  formData: unknown
): Promise<SubmitAppointmentResult> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Validate the form data
  const result = appointmentSchema.safeParse(formData);

  if (!result.success) {
    return {
      success: false,
      message: 'Validation failed. Please check your inputs.',
      errors: result.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const data = result.data;

  // Combine date and time
  const [hours, minutes] = data.time.split(':').map(Number);
  const dateTime = new Date(data.date);
  dateTime.setHours(hours, minutes, 0, 0);

  // Check if slot is still available
  const isSlotTaken = appointmentsDb.some(
    (apt) =>
      apt.doctorId === data.doctorId &&
      new Date(apt.dateTime).getTime() === dateTime.getTime() &&
      apt.status !== 'CANCELLED'
  );

  if (isSlotTaken) {
    return {
      success: false,
      message: 'This time slot is no longer available. Please choose another time.',
    };
  }

  // Generate appointment ID
  const appointmentId = `APT-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

  // Create appointment record
  const appointment: Appointment = {
    id: appointmentId,
    patientName: data.patientName,
    email: data.email,
    phone: data.phone,
    complaint: data.complaint,
    dateTime,
    doctorId: data.doctorId,
    serviceId: data.serviceId,
    isNewPatient: data.isNewPatient,
    status: 'PENDING',
    confirmationSent: false,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  // Save to mock database
  appointmentsDb.push(appointment);

  // Revalidate cache
  revalidateTag('appointments', 'max');

  // Send confirmation email (async, don't wait)
  sendConfirmationEmail(data.email, {
    appointmentId,
    patientName: data.patientName,
    doctorName: data.doctorName,
    serviceName: data.serviceName,
    dateTime,
  }).catch(console.error);

  return {
    success: true,
    message: 'Appointment booked successfully! A confirmation email will be sent shortly.',
    appointmentId,
  };
}

interface AppointmentDetails {
  appointmentId: string;
  patientName: string;
  doctorName: string;
  serviceName: string;
  dateTime: Date;
}

/**
 * Send confirmation email (mock implementation)
 */
export async function sendConfirmationEmail(
  email: string,
  appointmentDetails: AppointmentDetails
): Promise<{ success: boolean; message: string }> {
  // Simulate email sending delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  // In production, use a real email service like:
  // - SendGrid
  // - AWS SES
  // - Resend
  // - Nodemailer with SMTP

  console.log('📧 Sending confirmation email to:', email);
  console.log('Appointment details:', {
    ...appointmentDetails,
    dateTime: appointmentDetails.dateTime.toISOString(),
  });

  // Mock 5% failure rate
  if (Math.random() < 0.05) {
    throw new Error('Failed to send email');
  }

  // Update confirmation status in database
  const appointment = appointmentsDb.find(
    (apt) => apt.id === appointmentDetails.appointmentId
  );
  if (appointment) {
    appointment.confirmationSent = true;
    appointment.updatedAt = new Date();
  }

  return {
    success: true,
    message: `Confirmation email sent to ${email}`,
  };
}

/**
 * Check doctor availability for a specific date and time
 */
export async function checkDoctorAvailability(
  doctorId: string,
  date: string
): Promise<string[]> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 300));

  // All possible time slots
  const allSlots = [
    '08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30',
  ];

  // Get booked slots for this doctor on this date
  const targetDate = new Date(date).toDateString();
  const bookedSlots = appointmentsDb
    .filter(
      (apt) =>
        apt.doctorId === doctorId &&
        new Date(apt.dateTime).toDateString() === targetDate &&
        apt.status !== 'CANCELLED'
    )
    .map((apt) => {
      const d = new Date(apt.dateTime);
      return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
    });

  // Simulate some random booked slots for demo
  const randomBooked = allSlots.filter(() => Math.random() < 0.15);

  // Return available slots
  return allSlots.filter(
    (slot) => !bookedSlots.includes(slot) && !randomBooked.includes(slot)
  );
}

/**
 * Update appointment status
 */
export async function updateAppointmentStatus(
  appointmentId: string,
  status: AppointmentStatus
): Promise<{ success: boolean; message: string }> {
  const appointment = appointmentsDb.find((apt) => apt.id === appointmentId);

  if (!appointment) {
    return {
      success: false,
      message: 'Appointment not found',
    };
  }

  appointment.status = status;
  appointment.updatedAt = new Date();

  revalidateTag('appointments', 'max');

  return {
    success: true,
    message: `Appointment status updated to ${status}`,
  };
}

/**
 * Cancel an appointment
 */
export async function cancelAppointment(
  appointmentId: string,
  reason?: string
): Promise<{ success: boolean; message: string }> {
  const appointment = appointmentsDb.find((apt) => apt.id === appointmentId);

  if (!appointment) {
    return {
      success: false,
      message: 'Appointment not found',
    };
  }

  if (appointment.status === 'CANCELLED') {
    return {
      success: false,
      message: 'Appointment is already cancelled',
    };
  }

  if (appointment.status === 'COMPLETED') {
    return {
      success: false,
      message: 'Cannot cancel a completed appointment',
    };
  }

  appointment.status = 'CANCELLED';
  appointment.notes = reason ? `Cancelled: ${reason}` : 'Cancelled by patient';
  appointment.updatedAt = new Date();

  revalidateTag('appointments', 'max');

  return {
    success: true,
    message: 'Appointment cancelled successfully',
  };
}

/**
 * Get appointments by email
 */
export async function getAppointmentsByEmail(
  email: string
): Promise<Appointment[]> {
  return appointmentsDb.filter((apt) => apt.email === email);
}
