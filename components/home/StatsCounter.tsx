'use client';

import { useEffect, useState, useRef } from 'react';

interface StatItem {
  value: number;
  suffix?: string;
  label: string;
  icon: React.ReactNode;
}

interface StatsCounterProps {
  stats: StatItem[];
}

function useCountUp(end: number, duration: number = 2000, start: number = 0) {
  const [count, setCount] = useState(start);
  const [isInView, setIsInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * (end - start) + start));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, end, start, duration]);

  return { count, ref };
}

function StatCard({ stat, index }: { stat: StatItem; index: number }) {
  const { count, ref } = useCountUp(stat.value);

  return (
    <div
      ref={ref}
      className="relative p-6 rounded-2xl bg-white dark:bg-neutral-800 shadow-lg hover:shadow-xl transition-all duration-300 group"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-xl gradient-hero flex items-center justify-center text-white group-hover:scale-110 transition-transform">
          {stat.icon}
        </div>
        <div>
          <p className="text-3xl font-bold text-neutral-900 dark:text-white">
            {count}
            {stat.suffix}
          </p>
          <p className="text-neutral-600 dark:text-neutral-400 text-sm font-medium">
            {stat.label}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function StatsCounter({ stats }: StatsCounterProps) {
  return (
    <section className="py-16 bg-gradient-to-b from-neutral-50 to-white dark:from-neutral-900 dark:to-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
