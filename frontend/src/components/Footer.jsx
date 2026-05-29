import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-teal-500 rounded-xl flex items-center justify-center">
                <span className="text-white text-lg font-bold">N</span>
              </div>
              <div>
                <p className="text-white font-bold text-lg leading-tight">NovaCare</p>
                <p className="text-teal-400 text-xs font-medium tracking-wide">MULTI SPECIALITY CLINIC</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Providing exceptional healthcare with compassion and innovation. Your health is our highest priority at NovaCare.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/#about" className="hover:text-teal-400 transition-colors">About Us</a></li>
              <li><a href="/#services" className="hover:text-teal-400 transition-colors">Our Services</a></li>
              <li><a href="/#doctors" className="hover:text-teal-400 transition-colors">Our Doctors</a></li>
              <li><a href="/#contact" className="hover:text-teal-400 transition-colors">Contact</a></li>
              <li><Link to="/login" className="hover:text-teal-400 transition-colors">Book Appointment</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex items-start gap-2">
                <span className="mt-0.5">📍</span>
                <span>42, Healthcare Avenue,<br />Mumbai - 400 001</span>
              </li>
              <li className="flex items-center gap-2">
                <span>📞</span>
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2">
                <span>✉️</span>
                <span>care@novacare.in</span>
              </li>
              <li className="flex items-center gap-2">
                <span>🕐</span>
                <span>Mon–Sat: 8AM – 8PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © 2024 NovaCare Multi Speciality Clinic. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs">
            Built with care for better health outcomes.
          </p>
        </div>
      </div>
    </footer>
  )
}
