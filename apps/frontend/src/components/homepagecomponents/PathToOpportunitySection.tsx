'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export function PathToOpportunitySection() {
  const [selectedCategory, setSelectedCategory] = useState('Software Engineers');
  const [activeStep, setActiveStep] = useState(1);
  const [lineProgress, setLineProgress] = useState(0);
  const [showActiveStepText, setShowActiveStepText] = useState(false);
  const activeStepRef = useRef(1);
  const isPausedRef = useRef(false);
  const stepInitialWaitRef = useRef(false);
  const isInitialMountRef = useRef(true);
  const primaryColor = '#7F5BFF';

  const jobFilters = ['Software Engineers', 'AI/ML Engineers', 'Full Stack Developers', 'Data Scientist', 'DevOps', 'UI UX Designer'];

  // Initial mount: Set up step 1 with proper timing
  useEffect(() => {
    if (isInitialMountRef.current) {
      isInitialMountRef.current = false;
      stepInitialWaitRef.current = true;
      isPausedRef.current = true;
      
      // Wait 300ms, then show step 1 text and start line animation
      const timer = setTimeout(() => {
        setShowActiveStepText(true); // Show step 1 text
        stepInitialWaitRef.current = false;
        isPausedRef.current = false; // Start line animation
      }, 300);
      
      return () => clearTimeout(timer);
    }
    return undefined;
  }, []);

  useEffect(() => {
    // Skip the initial mount (activeStep = 1 on mount is handled above)
    if (isInitialMountRef.current) {
      return;
    }
    
    activeStepRef.current = activeStep;
    // When step changes (step 2, 3, 4), reset line progress and trigger initial wait
    setLineProgress(0);
    setShowActiveStepText(false); // Hide text initially
    stepInitialWaitRef.current = true;
    isPausedRef.current = true;
    
    // Wait 300ms before starting line animation and showing text for the new step
    const timer = setTimeout(() => {
      setShowActiveStepText(true); // Show text after 300ms wait
      stepInitialWaitRef.current = false;
      isPausedRef.current = false; // Start line animation
    }, 300);
    
    return () => clearTimeout(timer);
  }, [activeStep]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (isPausedRef.current || stepInitialWaitRef.current) {
        return;
      }

      setLineProgress((prev) => {
        const currentStep = activeStepRef.current;
        
        if (prev >= 100) {
          if (currentStep >= 4) {
            isPausedRef.current = true;
            setTimeout(() => {
              setActiveStep(1);
              activeStepRef.current = 1;
              setLineProgress(0);
              isPausedRef.current = false;
            }, 1500);
            return 100;
          }
          
          isPausedRef.current = true;
          // Wait after line completes before moving to next step
          // Extra delay between step 2 and step 3
          console.log('Line completed! Current step:', currentStep, 'Moving to step:', currentStep + 1);
          const delay = currentStep === 2 ? 4000 : 1000; // 4 seconds for step 2→3, 1 second for others
          console.log('Delay before next step:', delay, 'ms');
          setTimeout(() => {
            console.log('Moving to next step now. Previous step was:', currentStep);
            setActiveStep((current) => {
              activeStepRef.current = current + 1;
              return current + 1;
            });
            setLineProgress(0);
            isPausedRef.current = false;
          }, delay);
          
          return 100;
        }
        // Adjust increment based on current step
        // Step 2→3: very slow animation (0.25 increment = ~20 seconds)
        // Other steps: normal animation (1.5 increment = ~3.3 seconds)
        const increment = currentStep === 2 ? 0.25 : 1.5;
        const newProgress = prev + increment;
        // Log progress at key milestones (0%, 25%, 50%, 75%, 100%)
        if (Math.floor(prev / 25) !== Math.floor(newProgress / 25)) {
          console.log(`Line progress: ${Math.floor(newProgress)}% for step ${currentStep} (increment: ${increment})`);
        }
        return newProgress;
      });
    }, 50);

    return () => clearInterval(interval);
  }, []);

  const timelineSteps = [
    {
      step: '1',
      title: 'Create your profile & upload your resume',
      description: 'Add your basic details, experience, and skills - then upload your resume to showcase your work. It\'s this way future employers to understand your skills clearly & quickly.',
    },
    {
      step: '2',
      title: 'Get verified',
      description: 'Once your profile is created, our team will review your information to ensure accuracy and authenticity. This helps us maintain a high-quality talent pool.',
    },
    {
      step: '3',
      title: 'Receive Interview invites',
      description: 'Based on your profile and preferences, we\'ll match you with relevant job opportunities. You\'ll receive interview invitations directly through our platform.',
    },
    {
      step: '4',
      title: 'Start working',
      description: 'Once you accept an offer, you\'re ready to start your new role! Our platform supports you through the onboarding process and beyond.',
    },
  ];

  return (
    <section className="px-4 sm:px-6 lg:px-12 py-8 sm:py-12 lg:py-20 bg-card/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-8 sm:mb-12">
          {/* Left Side */}
          <div>
            <p className="text-gray-300 mb-2 text-sm sm:text-base">Your Path To Success</p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 leading-tight">
              A Simple Path to Your Next Opportunity
            </h2>
            <p className="text-gray-300 mb-4 sm:mb-6 text-base sm:text-lg">
              From creating your profile to landing the job - our AI-powered process finds you the perfect talent and low-cost hiring.
            </p>
            <Link href="/signup">
              <Button className="flex items-center justify-center gap-2 w-full sm:w-fit text-sm sm:text-base">
                Find Job Now
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Button>
            </Link>
          </div>

          {/* Right Side - Timeline */}
          <div className="relative">
            <div className="space-y-6 sm:space-y-8">
              {timelineSteps.map((item, index) => {
                const stepNumber = index + 1;
                
                let lineFillPercentage = 0;
                // The line connects FROM this step TO the next step
                // So line at index 0 connects step 1->2, index 1 connects step 2->3, index 2 connects step 3->4
                const lineConnectsFromStep = index + 1;
                
                // Calculate line fill percentage
                // Line should be fully filled if the step it connects FROM is completed (past)
                if (lineConnectsFromStep < activeStep) {
                  lineFillPercentage = 100;
                } 
                // Line should animate if we're currently on the step it connects FROM
                // This means when activeStep = 1, line 1->2 animates
                // When activeStep = 2, line 2->3 animates
                // When activeStep = 3, line 3->4 animates
                else if (lineConnectsFromStep === activeStep) {
                  lineFillPercentage = lineProgress;
                } 
                // Line should be empty if we haven't reached the step it connects FROM yet
                else {
                  lineFillPercentage = 0;
                }
                
                // Step is active when it's the current step
                const isActive = stepNumber === activeStep;
                
                // Step is past when it's before the current step
                const isPast = stepNumber < activeStep;
                
                // Icon and text should appear together:
                // - Past steps: always visible
                // - Active step: only after 1 second wait via showActiveStepText
                // - Future steps: low opacity
                const shouldShowIcon = isPast || (isActive && showActiveStepText);
                let textOpacity = 0.1;
                if (isPast) {
                  textOpacity = 1;
                } else if (isActive && showActiveStepText) {
                  textOpacity = 1;
                }
                
                return (
                  <div key={index} className="flex gap-3 sm:gap-4">
                    <div className="flex flex-col items-center relative">
                      <div 
                        className="w-7 h-7 sm:w-8 sm:h-8 rounded-full relative z-30 flex-shrink-0 transition-all duration-500 ease-in-out border-2"
                        style={{
                          backgroundColor: shouldShowIcon ? primaryColor : '#1f2937',
                          borderColor: shouldShowIcon ? primaryColor : '#1f2937',
                          boxShadow: shouldShowIcon ? '0 0 20px rgba(127, 91, 255, 0.6)' : '0 0 0px rgba(127, 91, 255, 0)',
                        }}
                      >
                      </div>
                      {index < 3 && (
                        <div 
                          className="w-0.5 flex-shrink-0 relative z-10"
                          style={{ 
                            height: 'calc(100% + 1.5rem)',
                            marginTop: '0.5rem',
                            marginBottom: '0'
                          }}
                        >
                          <div className="absolute top-0 left-0 w-full h-full bg-border"></div>
                          <div 
                            className="absolute top-0 left-0 w-full"
                            style={{
                              height: `${lineFillPercentage}%`,
                              background: `linear-gradient(to bottom, ${primaryColor}, ${primaryColor})`,
                              transition: 'height 0.1s linear',
                              zIndex: 10,
                              opacity: lineFillPercentage > 0 ? 1 : 0
                            }}
                          ></div>
                        </div>
                      )}
                    </div>
                    <div className="flex-1 pb-6 sm:pb-8 min-w-0">
                      <h3 
                        className={`text-base sm:text-lg lg:text-xl font-semibold mb-1 sm:mb-2 transition-all duration-500 ease-in-out ${
                          isActive || isPast
                            ? 'text-white' 
                            : 'text-gray-300'
                        }`}
                        style={{
                          opacity: textOpacity,
                          transition: 'opacity 0.1s linear, color 0.5s ease-in-out'
                        }}
                      >
                        {item.title}
                      </h3>
                      <p 
                        className="text-sm sm:text-base text-gray-400 transition-all duration-500 ease-in-out"
                        style={{
                          opacity: textOpacity,
                          transition: 'opacity 0.1s linear'
                        }}
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Job Listings Below */}
        <div className="mt-8 sm:mt-12 lg:mt-16">
          <div className="flex flex-wrap gap-2 sm:gap-3 mb-6 sm:mb-8">
            {jobFilters.map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedCategory(filter)}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg transition-colors text-xs sm:text-sm whitespace-nowrap ${
                  selectedCategory === filter
                    ? 'bg-primary text-white'
                    : 'bg-card border border-border text-gray-300 hover:border-primary'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[1, 2, 3].map((item) => (
              <div key={item} className="bg-card rounded-xl p-4 sm:p-6 border border-border relative">
                <button className="absolute top-3 right-3 sm:top-4 sm:right-4 p-1">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400 hover:text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                  </svg>
                </button>
                <h3 className="text-lg sm:text-xl font-semibold mb-2 pr-8">Product Designer</h3>
                <p className="text-sm sm:text-base text-gray-400 mb-1 sm:mb-2">Spark Global</p>
                <p className="text-sm sm:text-base text-gray-400 mb-1 sm:mb-2">Remote (Any City)</p>
                <p className="text-sm sm:text-base text-gray-400 mb-1 sm:mb-2">3-5 years experience</p>
                <p className="text-sm sm:text-base text-gray-400 mb-1 sm:mb-2">₹ 25-40 LPA</p>
                <p className="text-xs sm:text-sm text-gray-500">2 weeks ago</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

