'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';

export function TalentListingsSection() {
  const [selectedCategory, setSelectedCategory] = useState('Software Engineers');
  const jobCategories = ['Software Engineers', 'MERN Engineers', 'Full Stack Developers', 'Data Scientist', 'DevOps'];

  return (
    <section className="px-4 sm:px-6 lg:px-12 py-8 sm:py-12 lg:py-20">
      <div className="max-w-7xl mx-auto">
        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-2 sm:gap-3 mb-6 sm:mb-8">
          {jobCategories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg transition-colors text-xs sm:text-sm whitespace-nowrap ${
                selectedCategory === category
                  ? 'bg-primary text-white'
                  : 'bg-card border border-border text-gray-300 hover:border-primary'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Talent Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className="bg-card rounded-xl p-4 sm:p-6 border border-border">
              <div className="flex items-start gap-3 sm:gap-4 mb-3 sm:mb-4">
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-semibold text-base sm:text-xl">J</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 sm:gap-2 mb-1 flex-wrap">
                    <h3 className="text-white font-semibold text-sm sm:text-base">Jack</h3>
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-400 mb-2 sm:mb-3 break-words">
                    Full Stack Developer | 2.5 years experience | Current CTC: 9.73 LPA
                  </p>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-2 sm:mb-3">
                    {['Profile', 'HTML5', 'Node.js', 'Express.js', 'MongoDB', 'MySQL', 'API', 'View CV'].map((skill, idx) => (
                      <span
                        key={idx}
                        className={`px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-xs whitespace-nowrap ${
                          skill === 'Profile'
                            ? 'bg-primary text-white'
                            : 'bg-background border border-border text-gray-300'
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-gray-400 line-clamp-3">
                    Full-Stack Developer with strong expertise in React, Node.js, TypeScript, and modern backend technologies. Experienced in building scalable, high-performance web applications, designing secure APIs, integrating databases, and delivering seamless user experiences.
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center px-4">
          <Button variant="secondary" className="flex items-center justify-center gap-2 mx-auto w-full sm:w-auto text-sm sm:text-base">
            Browse more profile
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Button>
        </div>
      </div>
    </section>
  );
}

