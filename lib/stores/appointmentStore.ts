import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface AppointmentFormData {
  // Step 1: Service
  serviceId: string;
  serviceName: string;
  
  // Step 2: Doctor
  doctorId: string;
  doctorName: string;
  specialty: string;
  
  // Step 3: Date & Time
  date: Date | null;
  time: string;
  
  // Step 4: Patient Info
  patientName: string;
  email: string;
  phone: string;
  complaint: string;
  isNewPatient: boolean;
}

interface AppointmentStore {
  // Modal state
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
  
  // Current step
  currentStep: number;
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  
  // Form data
  formData: Partial<AppointmentFormData>;
  updateFormData: (data: Partial<AppointmentFormData>) => void;
  resetFormData: () => void;
  
  // Submission state
  isSubmitting: boolean;
  setIsSubmitting: (value: boolean) => void;
}

const initialFormData: Partial<AppointmentFormData> = {
  serviceId: '',
  serviceName: '',
  doctorId: '',
  doctorName: '',
  specialty: '',
  date: null,
  time: '',
  patientName: '',
  email: '',
  phone: '',
  complaint: '',
  isNewPatient: true,
};

export const useAppointmentStore = create<AppointmentStore>()(
  persist(
    (set) => ({
      // Modal state
      isOpen: false,
      openModal: () => set({ isOpen: true }),
      closeModal: () => set({ isOpen: false, currentStep: 1 }),
      
      // Current step
      currentStep: 1,
      setStep: (step) => set({ currentStep: step }),
      nextStep: () => set((state) => ({ currentStep: Math.min(state.currentStep + 1, 5) })),
      prevStep: () => set((state) => ({ currentStep: Math.max(state.currentStep - 1, 1) })),
      
      // Form data
      formData: initialFormData,
      updateFormData: (data) =>
        set((state) => ({
          formData: { ...state.formData, ...data },
        })),
      resetFormData: () => set({ formData: initialFormData, currentStep: 1 }),
      
      // Submission state
      isSubmitting: false,
      setIsSubmitting: (value) => set({ isSubmitting: value }),
    }),
    {
      name: 'appointment-storage',
      partialize: (state) => ({ formData: state.formData, currentStep: state.currentStep }),
    }
  )
);
