import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import DoctorCard from '../components/DoctorCard'
import { DOCTORS, SERVICES } from '../utils/constants'

export default function LandingPage() {
  const { user } = useAuth()
  const navigate = useNavigate()

  const handleBookAppointment = () => {
    if (user) {
      navigate('/book')
    } else {
      navigate('/login')
    }
  }

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-sky-50 via-white to-teal-50 min-h-[92vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 right-10 w-72 h-72 bg-sky-100 rounded-full blur-3xl opacity-60" />
          <div className="absolute bottom-10 left-10 w-56 h-56 bg-teal-100 rounded-full blur-3xl opacity-50" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-flex items-center gap-2 bg-teal-50 text-teal-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
                <span className="w-2 h-2 bg-teal-500 rounded-full animate-pulse" />
                Trusted Healthcare Since 2010
              </span>
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Your Health,<br />
                <span className="text-teal-600">Our Priority</span>
              </h1>
              <p className="text-lg text-gray-500 mb-8 leading-relaxed max-w-xl">
                Trusted specialists and seamless appointment booking at NovaCare Multi Speciality Clinic. Experience world-class healthcare with compassionate professionals.
              </p>
              <div className="flex flex-wrap gap-4">
                <button onClick={handleBookAppointment} className="btn-primary text-base px-8 py-3.5">
                  Book Appointment
                </button>
                <a href="#doctors" className="btn-secondary text-base px-8 py-3.5">
                  View Doctors
                </a>
              </div>
              <div className="mt-10 flex items-center gap-8">
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">12+</p>
                  <p className="text-sm text-gray-500">Specialists</p>
                </div>
                <div className="w-px h-10 bg-gray-200" />
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">15K+</p>
                  <p className="text-sm text-gray-500">Happy Patients</p>
                </div>
                <div className="w-px h-10 bg-gray-200" />
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">14+</p>
                  <p className="text-sm text-gray-500">Years of Care</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/3938022/pexels-photo-3938022.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="NovaCare Clinic"
                  className="w-full h-[480px] object-cover"
                  onError={(e) => {
                    e.target.src = 'https://images.pexels.com/photos/247786/pexels-photo-247786.jpeg?auto=compress&cs=tinysrgb&w=800'
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-teal-900/20 to-transparent" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-card p-4 flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-xl">✅</div>
                <div>
                  <p className="text-xs text-gray-500">Today's Consultations</p>
                  <p className="font-bold text-gray-900">48 Appointments</p>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-card p-4 flex items-center gap-3">
                <div className="w-12 h-12 bg-sky-100 rounded-xl flex items-center justify-center text-xl">⭐</div>
                <div>
                  <p className="text-xs text-gray-500">Patient Rating</p>
                  <p className="font-bold text-gray-900">4.9 / 5.0</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Doctors Section */}
      <section id="doctors" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-teal-600 font-semibold text-sm uppercase tracking-wider">Meet the Team</span>
            <h2 className="section-title mt-2">Our Expert Doctors</h2>
            <p className="section-subtitle">Skilled specialists dedicated to your health</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DOCTORS.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
          <div className="text-center mt-10">
            <button onClick={handleBookAppointment} className="btn-primary px-10">
              Book an Appointment
            </button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-teal-600 font-semibold text-sm uppercase tracking-wider">What We Offer</span>
            <h2 className="section-title mt-2">Our Specialities</h2>
            <p className="section-subtitle">Comprehensive healthcare across all major disciplines</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <div key={service.title} className="card p-6 hover:-translate-y-1 transition-all duration-300 group cursor-pointer">
                <div className="w-14 h-14 bg-teal-50 group-hover:bg-teal-100 rounded-2xl flex items-center justify-center text-2xl mb-4 transition-colors">
                  {service.icon}
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{service.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?auto=compress&cs=tinysrgb&w=700"
                alt="About NovaCare"
                className="rounded-2xl shadow-xl w-full h-96 object-cover"
                onError={(e) => {
                  e.target.src = 'https://images.pexels.com/photos/247786/pexels-photo-247786.jpeg?auto=compress&cs=tinysrgb&w=700'
                }}
              />
              <div className="absolute bottom-4 right-4 bg-white rounded-xl shadow-card p-4">
                <p className="text-teal-600 font-bold text-2xl">14+</p>
                <p className="text-gray-600 text-sm">Years of Excellence</p>
              </div>
            </div>
            <div>
              <span className="text-teal-600 font-semibold text-sm uppercase tracking-wider">About Us</span>
              <h2 className="section-title mt-2">Committed to Your Well-being</h2>
              <p className="text-gray-600 leading-relaxed mb-5">
                NovaCare Multi Speciality Clinic has been providing world-class medical care since 2010. We combine modern technology with a compassionate approach to ensure the best outcomes for every patient.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                With a team of experienced specialists across 6 departments, state-of-the-art diagnostic equipment, and a patient-first philosophy, we are your trusted partner in health.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: '🏥', text: 'Advanced Facilities' },
                  { icon: '👨‍⚕️', text: 'Expert Specialists' },
                  { icon: '🕐', text: '24/7 Emergency Care' },
                  { icon: '💊', text: 'Modern Treatments' },
                ].map((item) => (
                  <div key={item.text} className="flex items-center gap-3 bg-gray-50 px-4 py-3 rounded-xl">
                    <span className="text-xl">{item.icon}</span>
                    <span className="text-gray-700 font-medium text-sm">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-teal-600 font-semibold text-sm uppercase tracking-wider">Get in Touch</span>
            <h2 className="section-title mt-2">Contact Us</h2>
            <p className="section-subtitle">We're here to help and answer any questions</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { icon: '📍', title: 'Visit Us', info: '42, Healthcare Avenue, Mumbai – 400 001' },
              { icon: '📞', title: 'Call Us', info: '+91 98765 43210\nEmergency: +91 98765 00000' },
              { icon: '✉️', title: 'Email Us', info: 'care@novacare.in\nappointments@novacare.in' },
            ].map((c) => (
              <div key={c.title} className="card p-6 text-center hover:-translate-y-1 transition-all duration-300">
                <div className="text-4xl mb-3">{c.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{c.title}</h3>
                <p className="text-gray-500 text-sm whitespace-pre-line">{c.info}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-teal-600 to-sky-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to prioritize your health?</h2>
          <p className="text-teal-100 mb-8">Book your appointment in minutes with NovaCare's leading specialists.</p>
          <button onClick={handleBookAppointment} className="bg-white text-teal-700 font-bold px-10 py-4 rounded-xl hover:bg-teal-50 transition-colors shadow-lg">
            Book Appointment Now
          </button>
        </div>
      </section>
    </div>
  )
}