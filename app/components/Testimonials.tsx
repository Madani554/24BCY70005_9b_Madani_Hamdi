'use client';

import { Star } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'CEO at TechStartup',
      image: '👩‍💼',
      comment: 'This platform transformed how we deploy applications. Absolutely game-changing for our team.',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'CTO at InnovateLabs',
      image: '👨‍💻',
      comment: 'Best decision we made. The performance improvements were immediate and measurable.',
      rating: 5,
    },
    {
      name: 'Emily Rodriguez',
      role: 'Founder at CloudFirst',
      image: '👩‍🔬',
      comment: 'Outstanding support team and incredible documentation. Highly recommended!',
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-gray-950/80 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Loved by Developers & Teams
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            See what industry leaders are saying about our platform.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="p-8 rounded-lg border border-gray-200 hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-white to-gray-50"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Comment */}
              <p className="text-gray-600 mb-6 leading-relaxed">
                "{testimonial.comment}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="text-2xl">{testimonial.image}</div>
                <div>
                  <p className="font-bold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
