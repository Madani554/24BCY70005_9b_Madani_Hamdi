'use client';

import { ArrowRight, Play } from 'lucide-react';
import GlowButton from './GlowButton';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-12 overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-cyan-50 z-0" />
      
      {/* Animated Background Elements */}
      <div className="absolute top-20 right-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
      <div className="absolute top-40 left-10 w-72 h-72 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 bg-white rounded-full shadow-md border border-gray-200">
          <span className="w-2 h-2 bg-green-500 rounded-full" />
          <span className="text-sm font-medium text-gray-700">Now Available for Everyone</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-gradient-to-r from-gray-900 via-blue-800 to-cyan-600 bg-clip-text text-transparent">
          Transform Your Digital Presence
        </h1>

        {/* Subheading */}
        <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
          Build scalable, high-performance applications with modern technology. Join thousands of companies trusting our platform.
        </p>

        {/* CTA Buttons with Glow Effect */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 relative z-20">
          <GlowButton
            variant="primary"
            onClick={() => window.location.href = '#pricing'}
          >
            Get Started Free
            <ArrowRight size={20} />
          </GlowButton>
          <GlowButton
            variant="secondary"
            onClick={() => alert('Demo video coming soon!')}
          >
            <Play size={20} />
            Watch Demo
          </GlowButton>
        </div>

        {/* Social Proof */}
        <div className="pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-600 mb-4">Trusted by leading companies</p>
          <div className="flex justify-center items-center gap-8 flex-wrap">
            {['TechCorp', 'InnovateLabs', 'FutureScale', 'CloudFirst'].map((company) => (
              <div key={company} className="text-gray-400 font-semibold">
                {company}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
