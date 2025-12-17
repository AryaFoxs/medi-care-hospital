// TypeScript interfaces matching Prisma schema for type safety

export type AppointmentStatus = 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED' | 'NO_SHOW';

export interface Doctor {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  specialty: string; // Changed from specialization to match mock data
  education?: string;
  experience: number;
  rating: number;
  languages: string[];
  availability: string[]; // Added to match mock data
  bio?: string;
  image?: string; // Added to match mock data
  imageUrl?: string;
  isActive?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
  schedules?: DoctorSchedule[];
  appointments?: Appointment[];
}

export interface DoctorSchedule {
  id: string;
  doctorId: string;
  dayOfWeek: number; // 0 = Sunday, 1 = Monday, etc.
  startTime: string; // "08:00"
  endTime: string; // "17:00"
  isActive: boolean;
  doctor?: Doctor;
}

export interface Service {
  id: string;
  slug?: string;
  title: string; // Changed from name to match mock data
  description: string;
  icon?: string;
  features?: string[]; // Added to match mock data
  imageUrl?: string;
  isActive?: boolean;
  order?: number;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface Appointment {
  id: string;
  patientName: string;
  email: string;
  phone: string;
  complaint?: string;
  dateTime: Date;
  status: AppointmentStatus;
  isNewPatient: boolean;
  notes?: string;
  confirmationSent: boolean;
  createdAt: Date;
  updatedAt: Date;
  doctorId: string;
  doctor?: Doctor;
  serviceId?: string;
  service?: Service;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: Date;
}

// API Request/Response types
export interface CreateAppointmentRequest {
  patientName: string;
  email: string;
  phone: string;
  complaint?: string;
  dateTime: string; // ISO string
  doctorId: string;
  serviceId?: string;
  isNewPatient?: boolean;
}

export interface DoctorFilterParams {
  specialization?: string;
  search?: string;
  isActive?: boolean;
}

export interface AvailabilitySlot {
  time: string;
  available: boolean;
}

export interface AvailabilityResponse {
  doctorId: string;
  date: string;
  slots: AvailabilitySlot[];
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Pagination types
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Blog types
export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  image?: string;
  category: string;
}
