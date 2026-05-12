/**
 * WhyUs Component
 * Three feature cards: Handcrafted, Worldwide Delivery, Certificate of Authenticity
 */

import React from 'react'
import { Hammer, Globe, Shield } from 'lucide-react'

interface FeatureCard {
  icon: React.ReactNode
  title: string
  description: string
}

const features: FeatureCard[] = [
  {
    icon: <Hammer size={32} />,
    title: 'Handcrafted in Morocco',
    description: 'Each piece is meticulously crafted by skilled artisans using traditional techniques passed down through generations.',
  },
  {
    icon: <Globe size={32} />,
    title: 'Worldwide Delivery',
    description: 'We ship to over 100 countries with secure packaging and tracking. Your treasures arrive safe and pristine.',
  },
  {
    icon: <Shield size={32} />,
    title: 'Certificate of Authenticity',
    description: 'Every Tigmi purchase comes with a certificate verifying the artisan, region, and authenticity of your piece.',
  },
]

export function WhyUs() {
  return (
    <section id="why-tigmi" className="bg-white py-20">
      <div className="max-w-[100rem] mx-auto px-3 sm:px-4 lg:px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-garamond text-4xl md:text-5xl font-bold text-tigmi-dark">
            Why Choose Tigmi
          </h2>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white border-2 border-tigmi-border rounded-xl p-8 text-center hover:shadow-lg transition-shadow"
            >
              <div className="flex justify-center mb-4 text-tigmi-terracotta">
                {feature.icon}
              </div>
              <h3 className="font-garamond text-xl font-semibold text-tigmi-dark mb-3">
                {feature.title}
              </h3>
              <p className="text-tigmi-stone text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
