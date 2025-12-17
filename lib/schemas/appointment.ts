import { z } from 'zod';

// Step 1: Service Selection Schema
export const serviceSchema = z.object({
  serviceId: z.string().min(1, 'Please select a service'),
  serviceName: z.string().min(1, 'Service name is required'),
});

// Step 2: Doctor Selection Schema
export const doctorSchema = z.object({
  doctorId: z.string().min(1, 'Please select a doctor'),
  doctorName: z.string().min(1, 'Doctor name is required'),
  specialty: z.string().optional(),
});

// Step 3: Date & Time Schema
export const dateTimeSchema = z.object({
  date: z.date({ message: 'Please select a date' }),
  time: z.string().min(1, 'Please select a time slot'),
});

// Step 4: Patient Info Schema
export const patientSchema = z.object({
  patientName: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name is too long'),
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email'),
  phone: z
    .string()
    .min(10, 'Phone number must be at least 10 digits')
    .max(15, 'Phone number is too long')
    .regex(/^[0-9+\-\s]+$/, 'Invalid phone number format'),
  complaint: z
    .string()
    .min(10, 'Please describe your complaint in at least 10 characters')
    .max(500, 'Complaint description is too long'),
  isNewPatient: z.boolean(),
});

// Complete Appointment Schema
export const appointmentSchema = z.object({
  ...serviceSchema.shape,
  ...doctorSchema.shape,
  ...dateTimeSchema.shape,
  ...patientSchema.shape,
});

export type ServiceFormData = z.infer<typeof serviceSchema>;
export type DoctorFormData = z.infer<typeof doctorSchema>;
export type DateTimeFormData = z.infer<typeof dateTimeSchema>;
export type PatientFormData = z.infer<typeof patientSchema>;
export type AppointmentFormData = z.infer<typeof appointmentSchema>;
