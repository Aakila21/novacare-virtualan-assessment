import React from 'react'

export default function DoctorCard({ doctor }) {
  return (
    <div className="card group hover:-translate-y-1 transition-all duration-300">
      <div className="relative overflow-hidden h-56">
        <img
          src={doctor.image}
          alt={doctor.name}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.target.src = 'https://images.pexels.com/photos/5452268/pexels-photo-5452268.jpeg?auto=compress&cs=tinysrgb&w=400'
          }}
        />
        <div className="absolute top-3 right-3 bg-teal-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
          Available
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-900">{doctor.name}</h3>
        <p className="text-teal-600 font-semibold text-sm mt-0.5">{doctor.specialization}</p>
        <p className="text-gray-500 text-xs mt-1">{doctor.experience}</p>
        <p className="text-gray-600 text-sm mt-3 leading-relaxed">{doctor.description}</p>
        <div className="mt-4 flex items-center gap-2 text-xs text-gray-500 bg-sky-50 px-3 py-2 rounded-lg">
          <svg className="w-4 h-4 text-sky-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span className="font-medium text-sky-700">{doctor.available}</span>
        </div>
      </div>
    </div>
  )
}
