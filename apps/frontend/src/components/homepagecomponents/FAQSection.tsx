'use client';

import { useState } from 'react';

export function FAQSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: 'How Does The Platform Match Me With The Right Talent Or Job?',
      answer: 'Our AI-powered matching algorithm analyzes your skills, experience, and preferences to connect you with the most relevant opportunities.',
    },
    {
      question: 'Are The Candidates And Companies Verified?',
      answer: 'Yes! All candidates and companies go through a verification process to ensure authenticity and quality.',
    },
    {
      question: 'Is It Free To Create A Profile Or Post A Job?',
      answer: 'Yes! Creating a profile is completely free for job seekers. Employers can post jobs with our flexible pricing plans.',
    },
    {
      question: 'How Long Does It Take To Start Receiving Matches?',
      answer: 'Most users start receiving relevant matches within 24-48 hours of completing their profile.',
    },
  ];

  return (
    <section id="faq" className="px-4 sm:px-6 lg:px-12 py-8 sm:py-12 lg:py-20">
      <div className="max-w-4xl mx-auto">
        <p className="text-center text-gray-300 mb-2 text-sm sm:text-base">In Case You're Wondering</p>
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-4 sm:mb-6 px-2 leading-tight">
          Frequently Asked Questions
        </h2>
        <p className="text-center text-gray-300 mb-8 sm:mb-12 text-sm sm:text-base px-4">
          Everything you need to know about getting started, hiring, and using our platform - all in one place.
        </p>
        <div className="space-y-3 sm:space-y-4 mb-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-card rounded-lg border border-border overflow-hidden"
            >
              <button
                className="w-full px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between text-left hover:bg-card/80 transition-colors touch-manipulation"
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
              >
                <span className="font-semibold text-white pr-4 text-sm sm:text-base">{faq.question}</span>
                <svg
                  className={`w-5 h-5 sm:w-6 sm:h-6 text-gray-400 transition-transform flex-shrink-0 ${
                    openFaq === index ? 'rotate-45' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </button>
              {openFaq === index && (
                <div className="px-4 sm:px-6 pb-3 sm:pb-4 border-t border-border">
                  <p className="text-gray-300 pt-3 sm:pt-4 text-sm sm:text-base">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="text-center px-4">
          <button className="text-primary hover:text-primary-dark font-medium flex items-center justify-center gap-2 mx-auto text-sm sm:text-base py-2">
            Load More FAQs
            <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

