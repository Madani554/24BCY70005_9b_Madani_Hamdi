'use client';

import { CheckCircle } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Sign Up',
      description: 'Create your account in minutes with a few simple steps. No credit card required.',
    },
    {
      number: '02',
      title: 'Configure',
      description: 'Set up your project and customize settings to match your needs perfectly.',
    },
    {
      number: '03',
      title: 'Deploy',
      description: 'Deploy your application to production with a single click. Done in seconds.',
    },
    {
      number: '04',
      title: 'Scale',
      description: 'Watch your application grow without worrying about infrastructure limits.',
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-gray-950/80 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            How It Works
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Get started in four simple steps and start building amazing things today.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Step Card */}
              <div className="p-8 rounded-lg border border-gray-200 bg-white hover:shadow-lg transition-all duration-300 h-full">
                <div className="mb-6">
                  <div className="text-4xl font-bold text-transparent bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text">
                    {step.number}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">
                  {step.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {step.description}
                </p>
                <div className="flex items-center text-green-600 font-semibold">
                  <CheckCircle size={20} className="mr-2" />
                  Ready to go
                </div>
              </div>

              {/* Arrow Connector */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                  <div className="text-3xl text-blue-300">→</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
