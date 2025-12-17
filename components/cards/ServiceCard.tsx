import Link from 'next/link';
import { Service } from '@/types';

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <div className="card p-6 group">
      {/* Icon */}
      <div className="w-16 h-16 rounded-2xl gradient-hero flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
        <span className="text-3xl">{service.icon}</span>
      </div>

      {/* Title & Description */}
      <h3 className="text-xl font-semibold text-neutral-800 mb-2">
        {service.title}
      </h3>
      <p className="text-neutral-600 text-sm mb-4 line-clamp-2">
        {service.description}
      </p>

      {/* Features */}
      <ul className="space-y-2 mb-4">
        {service.features?.slice(0, 3).map((feature) => (
          <li key={feature} className="flex items-center gap-2 text-sm text-neutral-600">
            <svg className="w-4 h-4 text-accent-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            {feature}
          </li>
        ))}
      </ul>

      {/* Link */}
      <Link
        href="/services"
        className="inline-flex items-center gap-2 text-primary-600 font-medium text-sm hover:text-primary-700 transition-colors group/link"
      >
        Pelajari Lebih Lanjut
        <svg
          className="w-4 h-4 group-hover/link:translate-x-1 transition-transform"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </Link>
    </div>
  );
}
