/**
 * Testimonials Component
 * Three customer testimonials from different countries
 */

import React from 'react'

interface Testimonial {
  text: string
  author: string
  country: string
}

const testimonials: Testimonial[] = [
  {
    text: "The zellige mirror is absolutely stunning. The craftsmanship is exceptional and it brings so much character to my living room. I feel connected to Moroccan artistry every time I look at it.",
    author: 'Sophie Martin',
    country: 'France',
  },
  {
    text: "Tigmi shipped my Berber rug safely across the world. The quality exceeded my expectations, and the story behind each piece makes it so much more meaningful. Highly recommend!",
    author: 'James Thompson',
    country: 'Canada',
  },
  {
    text: "I've been collecting Moroccan décor for years, but Tigmi's selection and authenticity stand out. Each item arrives with its own certificate. This is true artisan work.",
    author: 'Fatima Al-Mansouri',
    country: 'United Arab Emirates',
  },
]

export function Testimonials() {
  return (
    <section className="bg-tigmi-sand py-20">
      <div className="max-w-[100rem] mx-auto px-3 sm:px-4 lg:px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-garamond text-4xl md:text-5xl font-bold text-tigmi-dark">
            Loved by Customers
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white border-2 border-tigmi-border rounded-xl p-8"
            >
              {/* Quote Mark */}
              <div className="text-4xl text-tigmi-gold mb-4">&ldquo;</div>

              {/* Testimonial Text */}
              <p className="font-garamond text-tigmi-dark italic mb-6 leading-relaxed">
                {testimonial.text}
              </p>

              {/* Author */}
              <div className="border-t border-tigmi-border pt-4">
                <p className="font-semibold text-tigmi-dark">{testimonial.author}</p>
                <p className="text-tigmi-stone text-sm">{testimonial.country}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
