import api from './axios'

export const generateSummary = async (caseId) => {
  const res = await api.post(`/ai/summarize/${caseId}`)
  return res.data
}

export const regenerateSummary = async (caseId) => {
  const res = await api.post(`/ai/regenerate/${caseId}`)
  return res.data
}

export const getCaseSummary = async (caseId) => {
  const res = await api.get(`/ai/summary/${caseId}`)
  return res.data
}

export const predictPriority = async (caseId) => {
  const res = await api.post(`/ai/predict-priority/${caseId}`)
  return res.data
}

export const getCasePriority = async (caseId) => {
  const res = await api.get(`/ai/priority/${caseId}`)
  return res.data
}

export const regeneratePriority = async (caseId) => {
  const res = await api.post(`/ai/regenerate-priority/${caseId}`)
  return res.data
}

export const generateHearingRecommendation = async (caseId) => {
  const res = await api.post(`/ai/hearing-recommendation/${caseId}`)
  return res.data
}

export const getHearingRecommendation = async (caseId) => {
  const res = await api.get(`/ai/hearing-recommendation/${caseId}`)
  return res.data
}

export const regenerateHearingRecommendation = async (caseId) => {
  const res = await api.post(`/ai/regenerate-hearing-recommendation/${caseId}`)
  return res.data
}

export const askAIChat = async (caseId, message) => {
  const res = await api.post(`/ai/chat/${caseId}`, { message })
  return res.data
}

export const summarizeFile = async (formData) => {
  const res = await api.post('/ai/summarize-file', formData)
  return res.data
}
