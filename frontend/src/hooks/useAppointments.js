import { useState, useEffect } from 'react'
import { getAppointments } from '../services/appointmentService'

export function useAppointments() {
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchAppointments = async () => {
    try {
      setLoading(true)
      const data = await getAppointments()
      setAppointments(data)
      setError(null)
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to load appointments')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAppointments()
  }, [])

  return { appointments, loading, error, refetch: fetchAppointments }
}
