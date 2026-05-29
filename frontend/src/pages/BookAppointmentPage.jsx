import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { bookAppointment } from '../services/appointmentService'
import { DOCTORS, TIME_SLOTS } from '../utils/constants'

export default function BookAppointmentPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    patient_name: user?.name || '',
    age: '',
    doctor_name: '',
    appointment_date: '',
    time_slot: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const today = new Date().toISOString().split('T')[0]

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!form.doctor_name || !form.appointment_date || !form.time_slot) {
      setError('Please fill in all fields.')
      return
    }
    setLoading(true)
    try {
      await bookAppointment({ ...form, age: parseInt(form.age, 10) })
      setSuccess(true)
      setTimeout(() => navigate('/dashboard'), 2000)
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to book appointment.')
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center pt-16 px-4">
        <div className="text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Appointment Booked!</h2>
          <p className="text-gray-500">Redirecting to your dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Book an Appointment</h1>
          <p className="text-gray-500 mt-1">Fill in the details to schedule your consultation</p>
        </div>

        <div className="card p-8">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-5 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Patient Name</label>
                <input
                  type="text"
                  name="patient_name"
                  className="input-field"
                  placeholder="Full name"
                  value={form.patient_name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Age</label>
                <input
                  type="number"
                  name="age"
                  className="input-field"
                  placeholder="Age"
                  value={form.age}
                  onChange={handleChange}
                  min="1"
                  max="120"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Select Doctor</label>
              <select
                name="doctor_name"
                className="input-field"
                value={form.doctor_name}
                onChange={handleChange}
                required
              >
                <option value="">Choose a specialist</option>
                {DOCTORS.map((doc) => (
                  <option key={doc.id} value={doc.name}>
                    {doc.name} — {doc.specialization}
                  </option>
                ))}
              </select>
            </div>

            {form.doctor_name && (
              <div className="bg-teal-50 rounded-xl p-4 flex items-center gap-3">
                <img
                  src={DOCTORS.find((d) => d.name === form.doctor_name)?.image}
                  alt={form.doctor_name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-teal-800 text-sm">{form.doctor_name}</p>
                  <p className="text-teal-600 text-xs">
                    {DOCTORS.find((d) => d.name === form.doctor_name)?.available}
                  </p>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Appointment Date</label>
                <input
                  type="date"
                  name="appointment_date"
                  className="input-field"
                  value={form.appointment_date}
                  onChange={handleChange}
                  min={today}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Time Slot</label>
                <select
                  name="time_slot"
                  className="input-field"
                  value={form.time_slot}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select time</option>
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>{slot}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="btn-outline flex-1 py-3"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="btn-primary flex-1 py-3 disabled:opacity-60"
              >
                {loading ? 'Booking...' : 'Confirm Booking'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
