import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export function FinalCTASection() {
  return (
    <section className="px-4 sm:px-6 lg:px-12 py-8 sm:py-12 lg:py-20 bg-card/30">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-gray-300 mb-2 text-sm sm:text-base">One Step Away</p>
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 px-2 leading-tight">
          Your next big opportunity is one click away.
        </h2>
        <p className="text-gray-300 mb-6 sm:mb-8 text-base sm:text-lg px-4">
          Unlock smarter hiring, better talent, and rapid growth - all in one powerful platform.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
          <Link href="/signup" className="w-full sm:w-auto">
            <Button className="flex items-center justify-center gap-2 w-full sm:w-auto text-sm sm:text-base">
              Build Your Team
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Button>
          </Link>
          <Link href="/signup" className="w-full sm:w-auto">
            <Button variant="secondary" className="flex items-center justify-center gap-2 w-full sm:w-auto text-sm sm:text-base">
              Find A Job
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

