'use client';

import { Zap, Shield, Gauge, Cloud, Users, Smartphone } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Optimized performance for blazing-fast load times and smooth user experiences.',
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Military-grade encryption and security protocols to protect your data.',
    },
    {
      icon: Gauge,
      title: 'Scalable Architecture',
      description: 'Seamlessly scale from startup to enterprise without compromising performance.',
    },
    {
      icon: Cloud,
      title: 'Global Infrastructure',
      description: 'Deploy globally with automatic CDN and edge computing support.',
    },
    {
      icon: Users,
      title: 'Easy Collaboration',
      description: 'Built-in tools for teams to work together efficiently and productively.',
    },
    {
      icon: Smartphone,
      title: 'Mobile Ready',
      description: 'Fully responsive design that works flawlessly on all devices.',
    },
  ];

  return (
    <section id="features" className="py-20 bg-gray-950/80 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Powerful Features Built for Success
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Everything you need to build, deploy, and scale modern applications.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
              className="p-8 border border-gray-700 rounded-lg hover:shadow-lg transition-all duration-300 hover:border-blue-500 bg-gray-900/50 backdrop-blur group"
            >
                <div className="mb-4 inline-block p-3 bg-gradient-to-br from-blue-900/50 to-cyan-900/50 rounded-lg group-hover:from-blue-800 group-hover:to-cyan-800 transition-all">
                  <Icon className="text-blue-400" size={28} />
                </div>
                <h3 className="text-xl font-bold mb-2 text-white">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
