import React, { useState } from 'react'
import { useAppointments } from '../hooks/useAppointments'
import { approveAppointment, rejectAppointment } from '../services/appointmentService'
import { STATUS_COLORS } from '../utils/constants'

export default function AdminPage() {
  const { appointments, loading, error, refetch } = useAppointments()
  const [processingId, setProcessingId] = useState(null)
  const [filterStatus, setFilterStatus] = useState('all')

  const handleApprove = async (id) => {
    setProcessingId(id)
    try {
      await approveAppointment(id)
      refetch()
    } catch {
      // silently fail; user can retry
    } finally {
      setProcessingId(null)
    }
  }

  const handleReject = async (id) => {
    setProcessingId(id)
    try {
      await rejectAppointment(id)
      refetch()
    } catch {
      // silently fail; user can retry
    } finally {
      setProcessingId(null)
    }
  }

  const filtered = filterStatus === 'all'
    ? appointments
    : appointments.filter((a) => a.status === filterStatus)

  const counts = {
    all: appointments.length,
    pending: appointments.filter((a) => a.status === 'pending').length,
    approved: appointments.filter((a) => a.status === 'approved').length,
    rejected: appointments.filter((a) => a.status === 'rejected').length,
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
          <p className="text-gray-500 mt-1">Manage all patient appointments</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total', key: 'all', color: 'bg-sky-50 text-sky-700 border-sky-200' },
            { label: 'Pending', key: 'pending', color: 'bg-yellow-50 text-yellow-700 border-yellow-200' },
            { label: 'Approved', key: 'approved', color: 'bg-green-50 text-green-700 border-green-200' },
            { label: 'Rejected', key: 'rejected', color: 'bg-red-50 text-red-700 border-red-200' },
          ].map(({ label, key, color }) => (
            <button
              key={key}
              onClick={() => setFilterStatus(key)}
              className={`card p-4 text-center border transition-all hover:-translate-y-0.5 ${color} ${filterStatus === key ? 'ring-2 ring-offset-1 ring-current' : ''}`}
            >
              <p className="text-2xl font-bold">{counts[key]}</p>
              <p className="text-sm font-medium">{label}</p>
            </button>
          ))}
        </div>

        {loading && (
          <div className="text-center py-16 text-gray-400">
            <svg className="w-8 h-8 animate-spin mx-auto mb-3 text-teal-400" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Loading appointments...
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-6 text-sm">
            {error}
          </div>
        )}

        {!loading && filtered.length === 0 && (
          <div className="card p-10 text-center text-gray-400">
            No appointments found for this filter.
          </div>
        )}

        {!loading && filtered.length > 0 && (
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="text-left px-5 py-3.5 font-semibold text-gray-600">Patient</th>
                    <th className="text-left px-5 py-3.5 font-semibold text-gray-600">Doctor</th>
                    <th className="text-left px-5 py-3.5 font-semibold text-gray-600">Date</th>
                    <th className="text-left px-5 py-3.5 font-semibold text-gray-600">Time</th>
                    <th className="text-left px-5 py-3.5 font-semibold text-gray-600">Status</th>
                    <th className="text-left px-5 py-3.5 font-semibold text-gray-600">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((appt, idx) => (
                    <tr
                      key={appt.id}
                      className={`border-b border-gray-50 hover:bg-gray-50 transition-colors ${idx % 2 === 0 ? '' : 'bg-gray-50/50'}`}
                    >
                      <td className="px-5 py-4">
                        <p className="font-medium text-gray-900">{appt.patient_name}</p>
                        <p className="text-gray-400 text-xs">Age: {appt.age}</p>
                      </td>
                      <td className="px-5 py-4 text-teal-600 font-medium">{appt.doctor_name}</td>
                      <td className="px-5 py-4 text-gray-600">{appt.appointment_date}</td>
                      <td className="px-5 py-4 text-gray-600 whitespace-nowrap">{appt.time_slot}</td>
                      <td className="px-5 py-4">
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${STATUS_COLORS[appt.status] || 'bg-gray-100 text-gray-600'}`}>
                          {appt.status}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        {appt.status === 'pending' ? (
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleApprove(appt.id)}
                              disabled={processingId === appt.id}
                              className="bg-green-500 hover:bg-green-600 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors disabled:opacity-50"
                            >
                              {processingId === appt.id ? '...' : 'Accept'}
                            </button>
                            <button
                              onClick={() => handleReject(appt.id)}
                              disabled={processingId === appt.id}
                              className="bg-red-500 hover:bg-red-600 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors disabled:opacity-50"
                            >
                              {processingId === appt.id ? '...' : 'Reject'}
                            </button>
                          </div>
                        ) : (
                          <span className="text-gray-400 text-xs">No actions</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
