'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Logo } from '@/components/ui/Logo';
import { Button } from '@/components/ui/Button';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full px-4 sm:px-6 lg:px-12 py-4 sm:py-6 sticky top-0 z-50 bg-background/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Logo />
        <nav className="hidden md:flex items-center gap-4 lg:gap-6 -ml-8">
          <div className="relative group">
            <Link href="#" className="text-gray-300 hover:text-white transition-colors flex items-center gap-1 text-sm lg:text-base">
              Build Your Team
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </Link>
          </div>
          <div className="relative group">
            <Link href="#" className="text-gray-300 hover:text-white transition-colors flex items-center gap-1 text-sm lg:text-base">
              Find Job
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </Link>
          </div>
          <Link href="#" className="text-gray-300 hover:text-white transition-colors text-sm lg:text-base">
            About Us
          </Link>
          <Link href="#" className="text-gray-300 hover:text-white transition-colors text-sm lg:text-base">
            Contact
          </Link>
          <Link href="/signup">
            <Button className="px-3 py-2 text-xs lg:text-sm lg:px-4">
              Build Your Team
            </Button>
          </Link>
          <Link href="/signup">
            <Button variant="secondary" className="px-3 py-2 text-xs lg:text-sm lg:px-4">
              Find a Job
            </Button>
          </Link>
        </nav>
        <button 
          className="md:hidden w-8 h-8 flex items-center justify-center text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>
      
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-4 pb-4 border-t border-border">
          <nav className="flex flex-col gap-4 pt-4">
            <Link 
              href="#" 
              className="text-gray-300 hover:text-white transition-colors px-4 py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Build Your Team
            </Link>
            <Link 
              href="#" 
              className="text-gray-300 hover:text-white transition-colors px-4 py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Find Job
            </Link>
            <Link 
              href="#" 
              className="text-gray-300 hover:text-white transition-colors px-4 py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              About Us
            </Link>
            <Link 
              href="#" 
              className="text-gray-300 hover:text-white transition-colors px-4 py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </Link>
            <div className="flex flex-col gap-3 px-4 pt-2">
              <Link href="/signup" onClick={() => setMobileMenuOpen(false)}>
                <Button className="w-full">
                  Build Your Team
                </Button>
              </Link>
              <Link href="/signup" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="secondary" className="w-full">
                  Find a Job
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

