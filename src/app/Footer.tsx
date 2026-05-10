/**
 * Footer Component
 * Dark footer with logo, links, and tagline
 */

import React from 'react'
import { Instagram, Facebook, Music2 } from 'lucide-react'
import Image from 'next/image'

export function Footer() {
  return (
    <footer className="bg-tigmi-dark text-tigmi-sand">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-6 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-2">
              <Image src="/logo.svg" alt="TIGMI Logo" width={40} height={40} />
              <span className="font-garamond text-xl font-bold text-tigmi-gold">TIGMI</span>
            </div>
            <p className="text-tigmi-stone text-sm">
              Handcrafted in Morocco, delivered to your world
            </p>
          </div>

          {/* Shop */}
          <div>
            <h3 className="font-garamond font-semibold text-tigmi-gold mb-4">Shop</h3>
            <ul className="space-y-2 text-tigmi-stone text-sm">
              <li><a href="#" className="hover:text-tigmi-gold transition-colors">All Products</a></li>
              <li><a href="#" className="hover:text-tigmi-gold transition-colors">Mirrors</a></li>
              <li><a href="#" className="hover:text-tigmi-gold transition-colors">Rugs</a></li>
              <li><a href="#" className="hover:text-tigmi-gold transition-colors">Pottery</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-garamond font-semibold text-tigmi-gold mb-4">Company</h3>
            <ul className="space-y-2 text-tigmi-stone text-sm">
              <li><a href="#" className="hover:text-tigmi-gold transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-tigmi-gold transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-tigmi-gold transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-tigmi-gold transition-colors">Shipping</a></li>
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h3 className="font-garamond font-semibold text-tigmi-gold mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <a href="#" className="text-tigmi-stone hover:text-tigmi-gold transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-tigmi-stone hover:text-tigmi-gold transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-tigmi-stone hover:text-tigmi-gold transition-colors">
                <Music2 size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-tigmi-leather/30 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between text-tigmi-stone text-sm">
            <p>© 2025 Tigmi. All rights reserved</p>
            <p>Made with ♥ in Morocco</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

