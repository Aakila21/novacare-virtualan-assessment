import api from './api'

export const bookAppointment = async (data) => {
  const res = await api.post('/appointments', data)
  return res.data
}

export const getAppointments = async () => {
  const res = await api.get('/appointments')
  return res.data
}

export const updateAppointment = async (id, data) => {
  const res = await api.put(`/appointments/${id}`, data)
  return res.data
}

export const cancelAppointment = async (id, cancel_reason) => {
  const res = await api.delete(`/appointments/${id}`, { data: { cancel_reason } })
  return res.data
}

export const approveAppointment = async (id) => {
  const res = await api.put(`/appointments/${id}/approve`)
  return res.data
}

export const rejectAppointment = async (id) => {
  const res = await api.put(`/appointments/${id}/reject`)
  return res.data
}
