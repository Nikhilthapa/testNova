import { Button } from '@/components/ui/Button';

export function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Sarah Mitchell',
      role: 'Head of Talent, Northwind Studio',
      quote: 'The built-in workflow and applicant tracking finally gave our hiring team clarity. Everyone uses the same pipeline, and nothing slips through the cracks.',
    },
  ];

  return (
    <section className="px-4 sm:px-6 lg:px-12 py-8 sm:py-12 lg:py-20 pb-16 sm:pb-24 lg:pb-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Side */}
          <div className="order-2 lg:order-1">
            <p className="text-primary text-sm sm:text-base font-medium mb-3 sm:mb-4">
              <span style={{ color: '#835fff' }}>Where</span> <span style={{ color: '#a27cff' }}>Impact</span> <span style={{ color: '#b796ff' }}>Speaks</span> <span style={{ color: '#c6b5f0' }}>For</span> <span style={{ color: '#d5d4f5' }}>Itself</span>
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 leading-tight">
              Loved by teams and talent worldwide.
            </h2>
            <p className="text-gray-300 mb-4 sm:mb-6 text-base sm:text-lg">
              Real stories from people who use our platform to hire faster and get hired smarter.
            </p>
            <Button className="flex items-center gap-2 w-full sm:w-fit text-sm sm:text-base">
              See More
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Button>
          </div>

          {/* Right Side - Testimonial Cards */}
          <div className="relative order-1 lg:order-2">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`bg-card rounded-xl p-4 sm:p-6 border-2 ${index === 1 ? 'border-primary' : 'border-border'} relative ${index === 0 ? 'z-10' : index === 1 ? 'z-20 lg:-mt-8 lg:ml-4 mt-4' : 'z-10 lg:-mt-8 lg:ml-8 mt-4'}`}
              >
                <div className="flex items-start gap-3 sm:gap-4 mb-3 sm:mb-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-semibold text-sm sm:text-base">SM</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-semibold text-sm sm:text-base">{testimonial.name}</p>
                    <p className="text-xs sm:text-sm text-gray-400 break-words">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-gray-300 text-sm sm:text-base">&quot;{testimonial.quote}&quot;</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

