import api from './axios'

export const getHearings = async () => {
  const res = await api.get('/hearings')
  return res.data
}

export const getHearing = async (id) => {
  const res = await api.get(`/hearings/${id}`)
  return res.data
}

export const getHearingsByCase = async (caseId) => {
  const res = await api.get(`/hearings/case/${caseId}`)
  return res.data
}

export const createHearing = async (data) => {
  const res = await api.post('/hearings', data)
  return res.data
}

export const updateHearing = async ({ id, ...data }) => {
  const res = await api.put(`/hearings/${id}`, data)
  return res.data
}

export const deleteHearing = async (id) => {
  const res = await api.delete(`/hearings/${id}`)
  return res.data
}
