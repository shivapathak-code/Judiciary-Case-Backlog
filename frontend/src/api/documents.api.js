import api from './axios'

export const uploadDocument = async (formData) => {
  const res = await api.post('/documents/upload', formData)
  return res.data
}

export const getCaseDocuments = async (caseId) => {
  const res = await api.get(`/documents/case/${caseId}`)
  return res.data
}

export const getDocument = async (id) => {
  const res = await api.get(`/documents/${id}`)
  return res.data
}

export const deleteDocument = async (id) => {
  const res = await api.delete(`/documents/${id}`)
  return res.data
}
