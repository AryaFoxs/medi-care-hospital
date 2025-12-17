'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Heart,
  Brain,
  Baby,
  Bone,
  Eye,
  Stethoscope,
  Users,
  Building2,
  Award,
  Clock,
  Phone,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import StatsCounter from '@/components/home/StatsCounter';
import TestimonialsCarousel from '@/components/home/TestimonialsCarousel';
import AppointmentModal from '@/components/forms/AppointmentModal';
import { testimonials } from '@/lib/data/testimonials';

// Stats Data
const stats = [
  {
    value: 50,
    suffix: '+',
    label: 'Expert Doctors',
    icon: <Users className="w-6 h-6" />,
  },
  {
    value: 15000,
    suffix: '+',
    label: 'Patients Served',
    icon: <Heart className="w-6 h-6" />,
  },
  {
    value: 15,
    suffix: '+',
    label: 'Departments',
    icon: <Building2 className="w-6 h-6" />,
  },
  {
    value: 25,
    suffix: '+',
    label: 'Years Experience',
    icon: <Award className="w-6 h-6" />,
  },
];

// Featured Services
const featuredServices = [
  {
    id: 'cardiology',
    title: 'Cardiology',
    description: 'Comprehensive heart care with advanced diagnostic and treatment options.',
    icon: Heart,
    color: 'from-red-500 to-pink-500',
  },
  {
    id: 'neurology',
    title: 'Neurology',
    description: 'Expert care for brain and nervous system conditions.',
    icon: Brain,
    color: 'from-purple-500 to-indigo-500',
  },
  {
    id: 'pediatrics',
    title: 'Pediatrics',
    description: 'Specialized healthcare for infants, children, and adolescents.',
    icon: Baby,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'orthopedics',
    title: 'Orthopedics',
    description: 'Treatment for bones, joints, and musculoskeletal conditions.',
    icon: Bone,
    color: 'from-amber-500 to-orange-500',
  },
  {
    id: 'ophthalmology',
    title: 'Ophthalmology',
    description: 'Complete eye care from routine exams to complex surgeries.',
    icon: Eye,
    color: 'from-teal-500 to-emerald-500',
  },
  {
    id: 'general',
    title: 'General Medicine',
    description: 'Primary care for all ages with preventive health services.',
    icon: Stethoscope,
    color: 'from-primary-500 to-accent-500',
  },
];

// Medical Illustration SVG Component
function MedicalIllustration() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Background Circle */}
      <div className="absolute w-80 h-80 md:w-96 md:h-96 rounded-full bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-sm" />
      
      {/* Main Icon */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="w-40 h-40 md:w-52 md:h-52 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 shadow-2xl">
          <Heart className="w-20 h-20 md:w-28 md:h-28 text-white" strokeWidth={1.5} />
        </div>
        
        {/* Floating Elements */}
        <div className="absolute -top-4 -right-4 w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center animate-float">
          <Stethoscope className="w-8 h-8 text-white" />
        </div>
        <div className="absolute bottom-8 -left-8 w-14 h-14 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center animate-float delay-200">
          <Brain className="w-7 h-7 text-white" />
        </div>
        <div className="absolute -bottom-4 right-4 w-12 h-12 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center animate-float delay-300">
          <Sparkles className="w-6 h-6 text-white" />
        </div>
      </div>
      
      {/* Pulse Rings */}
      <div className="absolute w-64 h-64 md:w-80 md:h-80 rounded-full border border-white/20 animate-pulse" />
      <div className="absolute w-72 h-72 md:w-96 md:h-96 rounded-full border border-white/10" />
    </div>
  );
}

export default function HomePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 dark:from-primary-800 dark:via-primary-900 dark:to-neutral-900" />
        
        {/* Pattern Overlay */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
            backgroundSize: '32px 32px',
          }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="text-white">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
                <Clock className="w-4 h-4" />
                <span className="text-sm font-medium">24/7 Emergency Services</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Healthcare{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-300 to-accent-400">
                  Excellence
                </span>
                <br />
                You Can Trust
              </h1>
              
              <p className="text-lg text-white/80 mb-8 max-w-lg">
                Experience world-class medical care with our team of expert doctors,
                state-of-the-art facilities, and compassionate staff dedicated to your wellbeing.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="btn bg-white text-primary-700 hover:bg-neutral-100 shadow-lg hover:shadow-xl transition-all"
                >
                  <Heart className="w-5 h-5" />
                  Book Appointment
                </button>
                <Link
                  href="/services"
                  className="btn bg-white/10 text-white border border-white/20 hover:bg-white/20 backdrop-blur-sm"
                >
                  Our Services
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
              
              {/* Quick Stats */}
              <div className="flex gap-8 mt-10 pt-10 border-t border-white/20">
                <div>
                  <p className="text-3xl font-bold">50+</p>
                  <p className="text-sm text-white/60">Specialists</p>
                </div>
                <div>
                  <p className="text-3xl font-bold">15K+</p>
                  <p className="text-sm text-white/60">Patients</p>
                </div>
                <div>
                  <p className="text-3xl font-bold">4.9</p>
                  <p className="text-sm text-white/60">Rating</p>
                </div>
              </div>
            </div>

            {/* Illustration */}
            <div className="hidden lg:block h-[500px]">
              <MedicalIllustration />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Counter Section */}
      <StatsCounter stats={stats} />

      {/* Featured Services Grid */}
      <section className="py-20 bg-white dark:bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary-100 dark:bg-primary-900/50 text-primary-700 dark:text-primary-300 text-sm font-medium mb-4">
              Our Specialties
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white mb-4">
              Featured Medical Services
            </h2>
            <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
              We offer comprehensive healthcare services with cutting-edge technology
              and experienced specialists in various medical fields.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredServices.map((service) => {
              const Icon = service.icon;
              return (
                <Link
                  key={service.id}
                  href="/services"
                  className="group p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-800 hover:bg-white dark:hover:bg-neutral-700 border border-neutral-200 dark:border-neutral-700 hover:border-primary-300 dark:hover:border-primary-600 shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-neutral-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-neutral-600 dark:text-neutral-400 text-sm mb-4">
                    {service.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-primary-600 dark:text-primary-400 text-sm font-medium group-hover:gap-2 transition-all">
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              );
            })}
          </div>

          {/* View All Link */}
          <div className="text-center mt-10">
            <Link href="/services" className="btn btn-outline">
              View All Services
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Emergency Banner */}
      <section className="py-8 bg-gradient-to-r from-red-600 to-red-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4 text-white">
              <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center animate-pulse">
                <Phone className="w-7 h-7" />
              </div>
              <div>
                <p className="text-sm font-medium text-red-100">24/7 Emergency Hotline</p>
                <p className="text-2xl md:text-3xl font-bold">Need Urgent Care?</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a
                href="tel:118"
                className="btn bg-white text-red-600 hover:bg-red-50 shadow-lg font-bold text-lg px-8"
              >
                <Phone className="w-5 h-5" />
                Call 118
              </a>
              <p className="text-white/80 text-sm">
                or visit our{' '}
                <Link href="/contact" className="underline hover:text-white">
                  Emergency Department
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <TestimonialsCarousel testimonials={testimonials} />

      {/* Final CTA */}
      <section className="py-20 bg-neutral-50 dark:bg-neutral-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white mb-6">
            Ready to Take the First Step?
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 mb-8 max-w-2xl mx-auto">
            Schedule an appointment with our specialists today and experience
            healthcare that puts you first.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setIsModalOpen(true)}
              className="btn btn-primary"
            >
              <Heart className="w-5 h-5" />
              Book Appointment
            </button>
            <Link href="/doctors" className="btn btn-outline">
              Meet Our Doctors
            </Link>
          </div>
        </div>
      </section>

      {/* Appointment Modal */}
      <AppointmentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
