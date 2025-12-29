import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export function HeroSection() {
  return (
    <section className="px-4 sm:px-6 lg:px-12 py-8 sm:py-12 lg:py-20 pb-16 sm:pb-24 lg:pb-60">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-xs sm:text-sm md:text-base text-gray-300 mb-3 sm:mb-4"><span style={{ color: '#835fff' }}>A</span> <span style={{ color: '#a27cff' }}>Smarter</span> <span style={{ color: '#b796ff' }}>Way</span> <span style={{ color: '#c6b5f0' }}>to</span> <span style={{ color: '#d5d4f5' }}>Work</span> <span style={{ color: '#e4d3fa' }}>&</span> <span style={{ color: '#f3f2fa' }}>Hire</span></p>
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 leading-tight px-2">
          Where Top Talent Meets Next-Level Hiring
        </h1>
        <p className="text-sm sm:text-base md:text-lg text-gray-300 mb-6 sm:mb-8 max-w-3xl mx-auto px-4">
          A modern platform where job seekers stand out, companies hire smarter, and the entire hiring process becomes faster, clearer, and more transparent for everyone involved.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4">
          <Link href="/signup" className="w-full sm:w-auto">
            <Button className="px-6 sm:px-8 py-3 w-full sm:w-auto flex items-center justify-center gap-2 text-sm sm:text-base">
              <span style={{ color: '#fcfcfc' }}>Build your team</span> 
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Button>
          </Link>
          <Link href="/signup" className="w-full sm:w-auto">
            <Button variant="secondary" className="px-6 sm:px-8 py-3 w-full sm:w-auto flex items-center justify-center gap-2 text-sm sm:text-base">
              Find a Job
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

