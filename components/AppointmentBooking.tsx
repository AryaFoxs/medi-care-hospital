'use client';

import { Fragment, useEffect, useState, useCallback } from 'react';
import { Dialog, DialogPanel, Transition, TransitionChild } from '@headlessui/react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import DatePicker from 'react-datepicker';
import toast, { Toaster } from 'react-hot-toast';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Check,
  Loader2,
  Calendar,
  User,
  Stethoscope,
  Clock,
  Heart,
  Brain,
  Baby,
  Bone,
  Eye,
  Activity,
} from 'lucide-react';

import { useAppointmentStore } from '@/lib/stores/appointmentStore';
import {
  serviceSchema,
  doctorSchema,
  dateTimeSchema,
  patientSchema,
  type ServiceFormData,
  type DoctorFormData,
  type DateTimeFormData,
  type PatientFormData,
} from '@/lib/schemas/appointment';
import { doctors } from '@/lib/data/doctors';
import { services } from '@/lib/data/services';
import { submitAppointment, checkDoctorAvailability } from '@/app/actions/appointment';

import 'react-datepicker/dist/react-datepicker.css';

// Service icons mapping
const serviceIcons: Record<string, React.ElementType> = {
  Kardiologi: Heart,
  Neurologi: Brain,
  Pediatri: Baby,
  Ortopedi: Bone,
  Oftalmologi: Eye,
};

// Step indicator component
function StepIndicator({ currentStep }: { currentStep: number }) {
  const steps = [
    { num: 1, label: 'Service' },
    { num: 2, label: 'Doctor' },
    { num: 3, label: 'Date & Time' },
    { num: 4, label: 'Your Info' },
    { num: 5, label: 'Confirm' },
  ];

  return (
    <div className="flex items-center justify-center gap-2 mb-8">
      {steps.map((step, index) => (
        <Fragment key={step.num}>
          <div className="flex flex-col items-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
                currentStep > step.num
                  ? 'bg-green-500 text-white'
                  : currentStep === step.num
                  ? 'bg-primary-500 text-white'
                  : 'bg-neutral-200 dark:bg-neutral-700 text-neutral-500 dark:text-neutral-400'
              }`}
            >
              {currentStep > step.num ? <Check className="w-4 h-4" /> : step.num}
            </div>
            <span className="text-xs mt-1 text-neutral-500 dark:text-neutral-400 hidden sm:block">
              {step.label}
            </span>
          </div>
          {index < steps.length - 1 && (
            <div
              className={`w-8 h-0.5 ${
                currentStep > step.num
                  ? 'bg-green-500'
                  : 'bg-neutral-200 dark:bg-neutral-700'
              }`}
            />
          )}
        </Fragment>
      ))}
    </div>
  );
}

// Step 1: Service Selection
function Step1Service({ onNext }: { onNext: () => void }) {
  const { formData, updateFormData } = useAppointmentStore();
  const {
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ServiceFormData>({
    resolver: zodResolver(serviceSchema),
    defaultValues: {
      serviceId: formData.serviceId || '',
      serviceName: formData.serviceName || '',
    },
  });

  const selectedService = watch('serviceId');

  const onSubmit = (data: ServiceFormData) => {
    updateFormData(data);
    onNext();
  };

  const handleServiceSelect = (service: typeof services[0]) => {
    setValue('serviceId', service.id, { shouldValidate: true });
    setValue('serviceName', service.title, { shouldValidate: true });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold text-neutral-900 dark:text-white">
          Select a Service
        </h3>
        <p className="text-neutral-500 dark:text-neutral-400 text-sm mt-1">
          Choose the medical service you need
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 max-h-80 overflow-y-auto pr-2">
        {services.map((service) => {
          const Icon = serviceIcons[service.title] || Activity;
          const isSelected = selectedService === service.id;

          return (
            <button
              key={service.id}
              type="button"
              onClick={() => handleServiceSelect(service)}
              className={`p-4 rounded-xl border-2 text-left transition-all ${
                isSelected
                  ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/30'
                  : 'border-neutral-200 dark:border-neutral-700 hover:border-primary-300 dark:hover:border-primary-700'
              }`}
            >
              <Icon
                className={`w-6 h-6 mb-2 ${
                  isSelected ? 'text-primary-500' : 'text-neutral-400'
                }`}
              />
              <p className="font-medium text-neutral-900 dark:text-white text-sm">
                {service.title}
              </p>
            </button>
          );
        })}
      </div>

      {errors.serviceId && (
        <p className="text-red-500 text-sm text-center">{errors.serviceId.message}</p>
      )}

      <button
        type="submit"
        className="w-full btn btn-primary"
        disabled={!selectedService}
      >
        Continue
        <ChevronRight className="w-4 h-4" />
      </button>
    </form>
  );
}

// Step 2: Doctor Selection
function Step2Doctor({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  const { formData, updateFormData } = useAppointmentStore();
  const {
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<DoctorFormData>({
    resolver: zodResolver(doctorSchema),
    defaultValues: {
      doctorId: formData.doctorId || '',
      doctorName: formData.doctorName || '',
      specialty: formData.specialty || '',
    },
  });

  const selectedDoctor = watch('doctorId');

  const onSubmit = (data: DoctorFormData) => {
    updateFormData(data);
    onNext();
  };

  const handleDoctorSelect = (doctor: typeof doctors[0]) => {
    setValue('doctorId', doctor.id, { shouldValidate: true });
    setValue('doctorName', doctor.name, { shouldValidate: true });
    setValue('specialty', doctor.specialty, { shouldValidate: true });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold text-neutral-900 dark:text-white">
          Choose a Doctor
        </h3>
        <p className="text-neutral-500 dark:text-neutral-400 text-sm mt-1">
          Select from our expert medical team
        </p>
      </div>

      <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
        {doctors.map((doctor) => {
          const isSelected = selectedDoctor === doctor.id;

          return (
            <button
              key={doctor.id}
              type="button"
              onClick={() => handleDoctorSelect(doctor)}
              className={`w-full p-4 rounded-xl border-2 text-left transition-all flex items-center gap-4 ${
                isSelected
                  ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/30'
                  : 'border-neutral-200 dark:border-neutral-700 hover:border-primary-300 dark:hover:border-primary-700'
              }`}
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-400 to-accent-400 flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-neutral-900 dark:text-white">
                  {doctor.name}
                </p>
                <p className="text-sm text-primary-600 dark:text-primary-400">
                  {doctor.specialty}
                </p>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1">
                  <span className="text-yellow-500">★</span>
                  <span className="text-sm text-neutral-600 dark:text-neutral-400">
                    {doctor.rating}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {errors.doctorId && (
        <p className="text-red-500 text-sm text-center">{errors.doctorId.message}</p>
      )}

      <div className="flex gap-3">
        <button type="button" onClick={onBack} className="flex-1 btn btn-outline">
          <ChevronLeft className="w-4 h-4" />
          Back
        </button>
        <button type="submit" className="flex-1 btn btn-primary" disabled={!selectedDoctor}>
          Continue
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
}

// Step 3: Date & Time Selection
function Step3DateTime({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  const { formData, updateFormData } = useAppointmentStore();
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [isLoadingSlots, setIsLoadingSlots] = useState(false);

  const {
    handleSubmit,
    control,
    setValue,
    watch,
    formState: { errors },
  } = useForm<DateTimeFormData>({
    resolver: zodResolver(dateTimeSchema),
    defaultValues: {
      date: formData.date ? new Date(formData.date) : undefined,
      time: formData.time || '',
    },
  });

  const selectedDate = watch('date');
  const selectedTime = watch('time');

  // Fetch available slots when date changes
  const fetchSlots = useCallback(async (date: Date) => {
    setIsLoadingSlots(true);
    setValue('time', '');
    try {
      const slots = await checkDoctorAvailability(
        formData.doctorId || '',
        date.toISOString()
      );
      setAvailableSlots(slots);
    } catch {
      toast.error('Failed to load available slots');
    } finally {
      setIsLoadingSlots(false);
    }
  }, [formData.doctorId, setValue]);

  useEffect(() => {
    if (selectedDate) {
      fetchSlots(selectedDate);
    }
  }, [selectedDate, fetchSlots]);

  const onSubmit = (data: DateTimeFormData) => {
    updateFormData({
      date: data.date,
      time: data.time,
    });
    onNext();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold text-neutral-900 dark:text-white">
          Select Date & Time
        </h3>
        <p className="text-neutral-500 dark:text-neutral-400 text-sm mt-1">
          Choose your preferred appointment slot
        </p>
      </div>

      {/* Date Picker */}
      <div>
        <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
          <Calendar className="w-4 h-4 inline mr-2" />
          Select Date
        </label>
        <Controller
          control={control}
          name="date"
          render={({ field }) => (
            <DatePicker
              selected={field.value}
              onChange={(date) => field.onChange(date)}
              minDate={new Date()}
              filterDate={(date) => date.getDay() !== 0} // Exclude Sundays
              dateFormat="EEEE, MMMM d, yyyy"
              className="w-full px-4 py-3 rounded-xl border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
              placeholderText="Select a date"
            />
          )}
        />
        {errors.date && (
          <p className="text-red-500 text-sm mt-1">{errors.date.message}</p>
        )}
      </div>

      {/* Time Slots */}
      {selectedDate && (
        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
            <Clock className="w-4 h-4 inline mr-2" />
            Available Time Slots
          </label>

          {isLoadingSlots ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="w-6 h-6 animate-spin text-primary-500" />
              <span className="ml-2 text-neutral-500">Checking availability...</span>
            </div>
          ) : availableSlots.length > 0 ? (
            <div className="grid grid-cols-4 gap-2">
              {availableSlots.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setValue('time', slot, { shouldValidate: true })}
                  className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                    selectedTime === slot
                      ? 'bg-primary-500 text-white'
                      : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-primary-100 dark:hover:bg-primary-900/30'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          ) : (
            <p className="text-center py-4 text-neutral-500">
              No available slots for this date
            </p>
          )}
          {errors.time && (
            <p className="text-red-500 text-sm mt-2">{errors.time.message}</p>
          )}
        </div>
      )}

      <div className="flex gap-3">
        <button type="button" onClick={onBack} className="flex-1 btn btn-outline">
          <ChevronLeft className="w-4 h-4" />
          Back
        </button>
        <button
          type="submit"
          className="flex-1 btn btn-primary"
          disabled={!selectedDate || !selectedTime}
        >
          Continue
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
}

// Step 4: Patient Information
function Step4PatientInfo({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  const { formData, updateFormData } = useAppointmentStore();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PatientFormData>({
    resolver: zodResolver(patientSchema),
    defaultValues: {
      patientName: formData.patientName || '',
      email: formData.email || '',
      phone: formData.phone || '',
      complaint: formData.complaint || '',
      isNewPatient: formData.isNewPatient ?? true,
    },
  });

  const onSubmit = (data: PatientFormData) => {
    updateFormData(data);
    onNext();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold text-neutral-900 dark:text-white">
          Your Information
        </h3>
        <p className="text-neutral-500 dark:text-neutral-400 text-sm mt-1">
          Please provide your details
        </p>
      </div>

      {/* Patient Type */}
      <div className="flex gap-4 mb-4">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            {...register('isNewPatient')}
            value="true"
            className="w-4 h-4 text-primary-500"
          />
          <span className="text-neutral-700 dark:text-neutral-300">New Patient</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            {...register('isNewPatient')}
            value="false"
            className="w-4 h-4 text-primary-500"
          />
          <span className="text-neutral-700 dark:text-neutral-300">Returning Patient</span>
        </label>
      </div>

      <div>
        <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
          Full Name
        </label>
        <input
          {...register('patientName')}
          className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
          placeholder="Enter your full name"
        />
        {errors.patientName && (
          <p className="text-red-500 text-sm mt-1">{errors.patientName.message}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
            Email
          </label>
          <input
            type="email"
            {...register('email')}
            className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            placeholder="email@example.com"
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
            Phone
          </label>
          <input
            type="tel"
            {...register('phone')}
            className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            placeholder="08123456789"
          />
          {errors.phone && (
            <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
          Complaint / Reason for Visit
        </label>
        <textarea
          {...register('complaint')}
          rows={3}
          className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
          placeholder="Describe your symptoms or reason for appointment"
        />
        {errors.complaint && (
          <p className="text-red-500 text-sm mt-1">{errors.complaint.message}</p>
        )}
      </div>

      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onBack} className="flex-1 btn btn-outline">
          <ChevronLeft className="w-4 h-4" />
          Back
        </button>
        <button type="submit" className="flex-1 btn btn-primary">
          Continue
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
}

// Step 5: Confirmation
function Step5Confirmation({ onBack }: { onBack: () => void }) {
  const { formData, closeModal, resetFormData, isSubmitting, setIsSubmitting } = useAppointmentStore();

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    try {
      const result = await submitAppointment(formData);
      
      if (result.success) {
        toast.success(
          <div>
            <p className="font-semibold">{result.message}</p>
            <p className="text-sm">Appointment ID: {result.appointmentId}</p>
          </div>,
          { duration: 5000 }
        );
        resetFormData();
        closeModal();
      } else {
        toast.error(result.message);
      }
    } catch {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatDate = (date: Date | null | undefined) => {
    if (!date) return 'Not selected';
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold text-neutral-900 dark:text-white">
          Confirm Your Appointment
        </h3>
        <p className="text-neutral-500 dark:text-neutral-400 text-sm mt-1">
          Please review your appointment details
        </p>
      </div>

      <div className="space-y-4 bg-neutral-50 dark:bg-neutral-800/50 rounded-xl p-4">
        <div className="flex items-start gap-3">
          <Stethoscope className="w-5 h-5 text-primary-500 mt-0.5" />
          <div>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">Service</p>
            <p className="font-medium text-neutral-900 dark:text-white">
              {formData.serviceName}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <User className="w-5 h-5 text-primary-500 mt-0.5" />
          <div>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">Doctor</p>
            <p className="font-medium text-neutral-900 dark:text-white">
              {formData.doctorName}
            </p>
            <p className="text-sm text-primary-600 dark:text-primary-400">
              {formData.specialty}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Calendar className="w-5 h-5 text-primary-500 mt-0.5" />
          <div>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">Date & Time</p>
            <p className="font-medium text-neutral-900 dark:text-white">
              {formatDate(formData.date)}
            </p>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              at {formData.time}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <User className="w-5 h-5 text-primary-500 mt-0.5" />
          <div>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">Patient</p>
            <p className="font-medium text-neutral-900 dark:text-white">
              {formData.patientName}
            </p>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              {formData.email} • {formData.phone}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl p-4">
        <p className="text-sm text-yellow-800 dark:text-yellow-200">
          📋 Please arrive 15 minutes before your appointment time. Bring your ID and any relevant medical records.
        </p>
      </div>

      <div className="flex gap-3">
        <button
          type="button"
          onClick={onBack}
          disabled={isSubmitting}
          className="flex-1 btn btn-outline"
        >
          <ChevronLeft className="w-4 h-4" />
          Back
        </button>
        <button
          type="button"
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="flex-1 btn btn-primary"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Booking...
            </>
          ) : (
            <>
              <Check className="w-4 h-4" />
              Confirm Booking
            </>
          )}
        </button>
      </div>
    </div>
  );
}

// Main Component
export default function AppointmentBooking() {
  const { isOpen, closeModal, currentStep, nextStep, prevStep } = useAppointmentStore();

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1Service onNext={nextStep} />;
      case 2:
        return <Step2Doctor onNext={nextStep} onBack={prevStep} />;
      case 3:
        return <Step3DateTime onNext={nextStep} onBack={prevStep} />;
      case 4:
        return <Step4PatientInfo onNext={nextStep} onBack={prevStep} />;
      case 5:
        return <Step5Confirmation onBack={prevStep} />;
      default:
        return null;
    }
  };

  return (
    <>
      <Toaster position="top-center" />
      
      <Transition show={isOpen} as={Fragment}>
        <Dialog onClose={closeModal} className="relative z-50">
          {/* Backdrop */}
          <TransitionChild
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" />
          </TransitionChild>

          {/* Modal */}
          <div className="fixed inset-0 flex items-center justify-center p-4">
            <TransitionChild
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <DialogPanel className="w-full max-w-lg bg-white dark:bg-neutral-900 rounded-2xl shadow-2xl overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-neutral-200 dark:border-neutral-800">
                  <h2 className="text-lg font-semibold text-neutral-900 dark:text-white">
                    Book Appointment
                  </h2>
                  <button
                    onClick={closeModal}
                    className="p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                  >
                    <X className="w-5 h-5 text-neutral-500" />
                  </button>
                </div>

                {/* Content */}
                <div className="p-6">
                  <StepIndicator currentStep={currentStep} />
                  {renderStep()}
                </div>
              </DialogPanel>
            </TransitionChild>
          </div>
        </Dialog>
      </Transition>
    </>
  );
}

// Export a button component to open the modal
export function BookAppointmentButton({ className }: { className?: string }) {
  const { openModal } = useAppointmentStore();

  return (
    <button onClick={openModal} className={className || 'btn btn-primary'}>
      <Calendar className="w-5 h-5" />
      Book Appointment
    </button>
  );
}
