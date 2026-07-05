'use client';

import React from 'react'
import Link from 'next/link'
import { Phone, Mail, MapPin, Facebook, Twitter, Youtube } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="w-[95%] mx-auto px-4 py-5">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Brand & Description */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              <span className="text-2xl font-bold">Delhi Metro</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              My Delhi Metro (DMRC) provides world-class metro services 
              connecting Delhi, NCR, and beyond with safe, efficient, and sustainable transportation.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer" />
              <Twitter className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer" />
              <Youtube className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer" />
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact Info</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-3">
                <Phone className="h-4 w-4 text-blue-500 mt-0.5" />
                <div>
                  <p className="text-gray-400">Helpline</p>
                  <p className="text-white">155370</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="h-4 w-4 text-blue-500 mt-0.5" />
                <div>
                  <p className="text-gray-400">Email</p>
                  <p className="text-white">feedback@dmrc.org</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-blue-500 mt-0.5" />
                <div>
                  <p className="text-gray-400">Address</p>
                  <p className="text-white">Metro Bhawan, Fire Brigade Lane, New Delhi - 110002</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-3">
               <Link href="/route-planner" className="hover:text-blue-400">
               Route Planner
               </Link>
              </div>
              <div className="flex items-start space-x-3">
                <Link href="/delhi-metro-fare" className="hover:text-blue-400">
                Fares
                </Link>
              </div>
              <div className="flex items-start space-x-3">
                <Link href="/network" className="hover:text-blue-400">
                Station
                </Link>
              </div>
              <div className="flex items-start space-x-3">
                <Link href="/about" className="hover:text-blue-400">
                About Us
                </Link>
              </div>
              <div className="flex items-start space-x-3">
                <Link href="/contact" className="hover:text-blue-400">
                  Contact
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              &copy; 2026 My Delhi Metro. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm text-gray-400">
              <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
              <Link href="/terms-and-conditions" className="hover:text-white">Terms & conditions</Link>
              <Link href="/disclaimer" className="hover:text-white">Disclaimer</Link>
              <span className="hover:text-white cursor-pointer">Sitemap</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer