import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  IconChevronRight,
  IconCheck,
  IconDevices,
  IconPhone,
  IconAmbulance,
  IconHeartbeat,
  IconBrain,
  IconBabyCarriage,
  IconBone,
  IconMicroscope,
} from '@tabler/icons-react';
import servicesData from '@/data/services.json';
import RelatedDoctors from '@/components/services/RelatedDoctors';
import FAQAccordion from '@/components/services/FAQAccordion';
import { BookAppointmentButton } from '@/components/AppointmentBooking';

// Icon mapping
const iconMap: Record<string, React.ElementType> = {
  IconAmbulance,
  IconHeartbeat,
  IconBrain,
  IconBabyCarriage,
  IconBone,
  IconMicroscope,
};

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

// Generate static paths for all services
export async function generateStaticParams() {
  return servicesData.services.map((service) => ({
    slug: service.slug,
  }));
}

// Dynamic metadata
export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData.services.find((s) => s.slug === slug);

  if (!service) {
    return {
      title: 'Service Not Found',
    };
  }

  return {
    title: service.title,
    description: service.shortDescription,
    openGraph: {
      title: `${service.title} | MediCare Hospital`,
      description: service.shortDescription,
      type: 'website',
    },
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = servicesData.services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const Icon = iconMap[service.icon] || IconHeartbeat;

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden print:py-8">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 dark:from-primary-800 dark:via-primary-900 dark:to-neutral-900" />
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
              backgroundSize: '32px 32px',
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-sm text-white/70 mb-6 print:hidden">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <IconChevronRight className="w-4 h-4" />
            <Link href="/services" className="hover:text-white transition-colors">
              Services
            </Link>
            <IconChevronRight className="w-4 h-4" />
            <span className="text-white">{service.title}</span>
          </nav>

          <div className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center">
              <Icon className="w-10 h-10 text-white" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
                {service.title}
              </h1>
              <p className="text-lg text-white/80 max-w-2xl">
                {service.shortDescription}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 bg-neutral-50 dark:bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* About */}
              <div className="bg-white dark:bg-neutral-800 rounded-2xl p-6 md:p-8 shadow-sm">
                <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-4">
                  About This Service
                </h2>
                <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Features */}
              <div className="bg-white dark:bg-neutral-800 rounded-2xl p-6 md:p-8 shadow-sm">
                <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-6">
                  What We Offer
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {service.features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 p-4 bg-primary-50 dark:bg-primary-900/20 rounded-xl"
                    >
                      <div className="w-6 h-6 rounded-full bg-primary-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <IconCheck className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-neutral-700 dark:text-neutral-300">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Equipment */}
              <div className="bg-white dark:bg-neutral-800 rounded-2xl p-6 md:p-8 shadow-sm">
                <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-6">
                  <IconDevices className="w-6 h-6 inline mr-2 text-primary-500" />
                  Equipment & Technology
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {service.equipment.map((item, index) => (
                    <div
                      key={index}
                      className="p-4 border border-neutral-200 dark:border-neutral-700 rounded-xl hover:border-primary-300 dark:hover:border-primary-700 transition-colors"
                    >
                      <h3 className="font-semibold text-neutral-900 dark:text-white mb-1">
                        {item.name}
                      </h3>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQ */}
              <div className="bg-white dark:bg-neutral-800 rounded-2xl p-6 md:p-8 shadow-sm print:break-before-page">
                <h2 className="text-2xl font-bold text-neutral-900 dark:text-white mb-6">
                  Frequently Asked Questions
                </h2>
                <FAQAccordion faqs={service.faqs} />
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6 print:hidden">
              {/* Related Doctors */}
              <div className="bg-white dark:bg-neutral-800 rounded-2xl p-6 shadow-sm sticky top-24">
                <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-4">
                  Our Specialists
                </h3>
                <RelatedDoctors specialties={service.relatedSpecialties} />
                
                <Link
                  href="/doctors"
                  className="block text-center mt-4 text-primary-600 dark:text-primary-400 text-sm font-medium hover:underline"
                >
                  View All Doctors →
                </Link>
              </div>

              {/* Book Appointment CTA */}
              <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl p-6 text-white">
                <h3 className="text-lg font-semibold mb-2">
                  Need This Service?
                </h3>
                <p className="text-white/80 text-sm mb-4">
                  Book an appointment with our specialists today.
                </p>
                <BookAppointmentButton className="w-full btn bg-white text-primary-700 hover:bg-neutral-100" />
              </div>

      {/* Emergency Contact */}
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-red-700 dark:text-red-400 mb-2">
                  Emergency?
                </h3>
                <p className="text-red-600 dark:text-red-300 text-sm mb-4">
                  For medical emergencies, call immediately:
                </p>
                <a
                  href="tel:118"
                  className="flex items-center justify-center gap-2 w-full py-3 bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl transition-colors"
                >
                  <IconPhone className="w-5 h-5" />
                  Call 118
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
