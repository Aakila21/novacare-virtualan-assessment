import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useAppointments } from '../hooks/useAppointments'
import { updateAppointment, cancelAppointment } from '../services/appointmentService'
import AppointmentCard from '../components/AppointmentCard'
import Modal from '../components/Modal'
import { TIME_SLOTS } from '../utils/constants'

export default function DashboardPage() {
  const { user } = useAuth()
  const { appointments, loading, error, refetch } = useAppointments()
  const [editModal, setEditModal] = useState(false)
  const [cancelModal, setCancelModal] = useState(false)
  const [selectedAppointment, setSelectedAppointment] = useState(null)
  const [editForm, setEditForm] = useState({ appointment_date: '', time_slot: '' })
  const [cancelReason, setCancelReason] = useState('')
  const [actionLoading, setActionLoading] = useState(false)
  const [actionError, setActionError] = useState('')

  const today = new Date().toISOString().split('T')[0]

  const openEdit = (appointment) => {
    setSelectedAppointment(appointment)
    setEditForm({
      appointment_date: appointment.appointment_date,
      time_slot: appointment.time_slot,
    })
    setActionError('')
    setEditModal(true)
  }

  const openCancel = (appointment) => {
    setSelectedAppointment(appointment)
    setCancelReason('')
    setActionError('')
    setCancelModal(true)
  }

  const handleEdit = async (e) => {
    e.preventDefault()
    setActionLoading(true)
    setActionError('')
    try {
      await updateAppointment(selectedAppointment.id, editForm)
      setEditModal(false)
      refetch()
    } catch (err) {
      setActionError(err.response?.data?.detail || 'Failed to update appointment.')
    } finally {
      setActionLoading(false)
    }
  }

  const handleCancel = async (e) => {
    e.preventDefault()
    if (!cancelReason.trim()) {
      setActionError('Please provide a cancellation reason.')
      return
    }
    setActionLoading(true)
    setActionError('')
    try {
      await cancelAppointment(selectedAppointment.id, cancelReason)
      setCancelModal(false)
      refetch()
    } catch (err) {
      setActionError(err.response?.data?.detail || 'Failed to cancel appointment.')
    } finally {
      setActionLoading(false)
    }
  }

  const activeAppointments = appointments.filter((a) => a.status !== 'cancelled')
  const cancelledAppointments = appointments.filter((a) => a.status === 'cancelled')

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Bookings</h1>
            <p className="text-gray-500 mt-1">Welcome back, {user?.name}</p>
          </div>
          <Link to="/book" className="btn-primary">
            + New Appointment
          </Link>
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

        {!loading && appointments.length === 0 && (
          <div className="card p-12 text-center">
            <div className="text-5xl mb-4">📅</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No appointments yet</h3>
            <p className="text-gray-400 mb-6">Schedule your first consultation with our specialists.</p>
            <Link to="/book" className="btn-primary inline-block">Book Now</Link>
          </div>
        )}

        {!loading && activeAppointments.length > 0 && (
          <div className="space-y-4 mb-8">
            <h2 className="text-lg font-semibold text-gray-700">Active Appointments</h2>
            {activeAppointments.map((appt) => (
              <AppointmentCard
                key={appt.id}
                appointment={appt}
                onEdit={openEdit}
                onCancel={openCancel}
              />
            ))}
          </div>
        )}

        {!loading && cancelledAppointments.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-500">Cancelled Appointments</h2>
            {cancelledAppointments.map((appt) => (
              <AppointmentCard
                key={appt.id}
                appointment={appt}
                onEdit={openEdit}
                onCancel={openCancel}
              />
            ))}
          </div>
        )}
      </div>

      {/* Edit Modal */}
      <Modal isOpen={editModal} onClose={() => setEditModal(false)} title="Edit Appointment">
        <form onSubmit={handleEdit} className="space-y-4">
          {actionError && (
            <div className="bg-red-50 text-red-700 px-4 py-3 rounded-xl text-sm">{actionError}</div>
          )}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">New Date</label>
            <input
              type="date"
              className="input-field"
              value={editForm.appointment_date}
              onChange={(e) => setEditForm((p) => ({ ...p, appointment_date: e.target.value }))}
              min={today}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">New Time Slot</label>
            <select
              className="input-field"
              value={editForm.time_slot}
              onChange={(e) => setEditForm((p) => ({ ...p, time_slot: e.target.value }))}
              required
            >
              <option value="">Select time</option>
              {TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>{slot}</option>
              ))}
            </select>
          </div>
          <p className="text-xs text-amber-600 bg-amber-50 px-3 py-2 rounded-lg">
            Note: Appointments cannot be edited within 2 hours of the scheduled time.
          </p>
          <div className="flex gap-3 pt-1">
            <button type="button" onClick={() => setEditModal(false)} className="btn-outline flex-1">
              Cancel
            </button>
            <button type="submit" disabled={actionLoading} className="btn-primary flex-1 disabled:opacity-60">
              {actionLoading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Cancel Modal */}
      <Modal isOpen={cancelModal} onClose={() => setCancelModal(false)} title="Cancel Appointment">
        <form onSubmit={handleCancel} className="space-y-4">
          {actionError && (
            <div className="bg-red-50 text-red-700 px-4 py-3 rounded-xl text-sm">{actionError}</div>
          )}
          <p className="text-gray-600 text-sm">
            Are you sure you want to cancel your appointment with{' '}
            <strong>{selectedAppointment?.doctor_name}</strong> on{' '}
            <strong>{selectedAppointment?.appointment_date}</strong>?
          </p>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Reason for Cancellation</label>
            <textarea
              className="input-field resize-none h-24"
              placeholder="Please provide a reason..."
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
              required
            />
          </div>
          <p className="text-xs text-amber-600 bg-amber-50 px-3 py-2 rounded-lg">
            Note: Appointments cannot be cancelled within 2 hours of the scheduled time.
          </p>
          <div className="flex gap-3 pt-1">
            <button type="button" onClick={() => setCancelModal(false)} className="btn-outline flex-1">
              Keep Appointment
            </button>
            <button type="submit" disabled={actionLoading} className="btn-danger flex-1 disabled:opacity-60">
              {actionLoading ? 'Cancelling...' : 'Confirm Cancellation'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
