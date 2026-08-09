import api from './axios'

export const getCases = async (params = {}) => {
  const res = await api.get('/cases', { params })
  return res.data
}

export const getCase = async (id) => {
  const res = await api.get(`/cases/${id}`)
  return res.data
}

export const createCase = async (data) => {
  const res = await api.post('/cases', data)
  return res.data
}

export const updateCase = async ({ id, ...data }) => {
  const res = await api.put(`/cases/${id}`, data)
  return res.data
}

export const deleteCase = async (id) => {
  const res = await api.delete(`/cases/${id}`)
  return res.data
}
