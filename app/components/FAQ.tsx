'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: 'How do I get started with the platform?',
      answer: 'Simply sign up for a free account, create your first project, and follow our interactive onboarding guide. You\'ll be up and running in minutes.',
    },
    {
      question: 'Is there a free trial available?',
      answer: 'Yes! All plans come with a 14-day free trial. No credit card required to get started.',
    },
    {
      question: 'Can I scale my project as it grows?',
      answer: 'Absolutely. Our infrastructure automatically scales with your needs. You can upgrade your plan anytime without any downtime.',
    },
    {
      question: 'What kind of support do you offer?',
      answer: 'We offer 24/7 email support for all plans, with priority support and dedicated account managers for Professional and Enterprise tiers.',
    },
    {
      question: 'Is my data secure?',
      answer: 'Yes, we use enterprise-grade security including military-grade encryption, regular security audits, and comply with GDPR, SOC 2, and ISO 27001.',
    },
    {
      question: 'Can I integrate with other tools?',
      answer: 'Yes, we offer extensive API access and pre-built integrations with popular tools. Enterprise plans include custom integrations.',
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section id="faq" className="py-20 bg-gray-950/80 backdrop-blur">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-300">
            Find answers to common questions about our platform.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg overflow-hidden hover:border-blue-300 transition-colors"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 flex items-center justify-between bg-white hover:bg-gray-50 transition-colors cursor-pointer pointer-events-auto relative z-20"
              >
                <h3 className="text-lg font-semibold text-gray-900 text-left">
                  {faq.question}
                </h3>
                <ChevronDown
                  size={24}
                  className={`text-gray-600 flex-shrink-0 ml-4 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Answer */}
              {openIndex === index && (
                <div className="px-6 py-4 bg-gradient-to-br from-gray-50 to-white border-t border-gray-200 animate-in fade-in slide-in-from-top-2">
                  <p className="text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Still Have Questions */}
        <div className="mt-12 text-center p-8 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            Still have questions?
          </h3>
          <p className="text-gray-600 mb-4">
            Can't find the answer you're looking for? Our support team is here to help.
          </p>
          <button 
            onClick={() => alert('Connecting you to our support team...')}
            className="text-blue-600 font-semibold hover:text-blue-700 transition-colors cursor-pointer pointer-events-auto relative z-20"
          >
            Contact Support →
          </button>
        </div>
      </div>
    </section>
  );
}
