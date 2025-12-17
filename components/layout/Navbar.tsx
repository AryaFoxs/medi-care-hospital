'use client';

import { useState, useEffect, Fragment } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Dialog, DialogPanel, Transition, TransitionChild } from '@headlessui/react';
import ThemeToggle from '@/components/ui/ThemeToggle';
import { cn } from '@/utils/helpers';

interface NavbarProps {
  onOpenAppointment?: () => void;
}

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/doctors', label: 'Doctors' },
  { href: '/contact', label: 'Contact' },
  { href: '/blog', label: 'Blog' },
];

export default function Navbar({ onOpenAppointment }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  const isActiveLink = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled
            ? 'bg-white/95 dark:bg-neutral-900/95 backdrop-blur-lg shadow-md border-b border-neutral-200 dark:border-neutral-800'
            : 'bg-white/0 dark:bg-neutral-900/0'
        )}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-11 h-11 rounded-xl gradient-hero flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </div>
              <div className="hidden sm:block">
                <span className={cn(
                  "text-xl font-bold transition-colors",
                  isScrolled ? "text-primary-600 dark:text-primary-400" : "text-white"
                )}>
                  Medi
                </span>
                <span className={cn(
                  "text-xl font-bold transition-colors",
                  isScrolled ? "text-accent-600 dark:text-accent-400" : "text-accent-200"
                )}>
                  Care
                </span>
                <p className={cn(
                  "text-xs -mt-1 transition-colors",
                  isScrolled ? "text-neutral-500 dark:text-neutral-400" : "text-neutral-300"
                )}>
                  Hospital
                </p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'relative px-4 py-2 rounded-lg font-medium transition-all duration-200',
                    
                    // Animated Underline (Pseudo-element)
                    'after:absolute after:bottom-1.5 after:left-4 after:right-4 after:h-[2px] after:origin-center after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100',
                    
                    // Scrolled State
                    isScrolled && 'after:bg-primary-600 dark:after:bg-primary-400',
                    isScrolled && isActiveLink(link.href) && 'text-primary-600 dark:text-primary-400 font-bold',
                    isScrolled && !isActiveLink(link.href) && 'text-neutral-600 dark:text-neutral-300 hover:text-primary-600 dark:hover:text-primary-400',
                    
                    // Transparent State
                    !isScrolled && 'after:bg-white',
                    !isScrolled && isActiveLink(link.href) && 'text-white font-bold',
                    !isScrolled && !isActiveLink(link.href) && 'text-white/90 hover:text-white'
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-3">
              {/* Theme Toggle */}
              <ThemeToggle />

              {/* CTA Button - Desktop */}
              <Link
                href="/schedule"
                className="hidden md:inline-flex btn btn-primary"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                Book Appointment
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(true)}
                className={cn(
                  "lg:hidden p-2 rounded-lg transition-colors",
                  isScrolled 
                    ? "hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300" 
                    : "hover:bg-white/10 text-white"
                )}
                aria-label="Open menu"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Menu - Headless UI Dialog */}
      <Transition show={isMenuOpen} as={Fragment}>
        <Dialog onClose={() => setIsMenuOpen(false)} className="relative z-50">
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
            <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" />
          </TransitionChild>

          {/* Slide-in Panel */}
          <TransitionChild
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="translate-x-full"
            enterTo="translate-x-0"
            leave="ease-in duration-200"
            leaveFrom="translate-x-0"
            leaveTo="translate-x-full"
          >
            <DialogPanel className="fixed inset-y-0 right-0 w-full max-w-sm bg-white dark:bg-neutral-900 shadow-2xl">
              <div className="flex flex-col h-full">
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-neutral-200 dark:border-neutral-800">
                  <Link href="/" className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-xl gradient-hero flex items-center justify-center">
                      <svg
                        className="w-5 h-5 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <span className="text-lg font-bold text-primary-600 dark:text-primary-400">
                        Medi
                      </span>
                      <span className="text-lg font-bold text-accent-600 dark:text-accent-400">
                        Care
                      </span>
                    </div>
                  </Link>
                  <button
                    onClick={() => setIsMenuOpen(false)}
                    className="p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                    aria-label="Close menu"
                  >
                    <svg
                      className="w-6 h-6 text-neutral-700 dark:text-neutral-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>

                {/* Navigation Links */}
                <nav className="flex-1 overflow-y-auto p-4">
                  <ul className="space-y-1">
                    {navLinks.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className={cn(
                            'flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200',
                            isActiveLink(link.href)
                              ? 'text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/30'
                              : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                          )}
                        >
                          {link.label}
                          {isActiveLink(link.href) && (
                            <span className="ml-auto w-2 h-2 rounded-full bg-primary-500" />
                          )}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>

                {/* Footer */}
                <div className="p-4 border-t border-neutral-200 dark:border-neutral-800">
                  <Link
                    href="/schedule"
                    className="w-full btn btn-primary justify-center"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    Book Appointment
                  </Link>
                  <div className="mt-4 flex items-center justify-center gap-4 text-sm text-neutral-500 dark:text-neutral-400">
                    <a href="tel:+62211234567" className="hover:text-primary-600 transition-colors">
                      📞 (021) 1234-5678
                    </a>
                  </div>
                </div>
              </div>
            </DialogPanel>
          </TransitionChild>
        </Dialog>
      </Transition>
    </>
  );
}
