import api from './axios'

export const getDashboardStats = async () => {
  const res = await api.get('/dashboard/stats')
  return res.data
}

export const getMonthlyCaseTrends = async () => {
  const res = await api.get('/dashboard/monthly-case-trends')
  return res.data
}

export const getCaseStatusStats = async () => {
  const res = await api.get('/dashboard/case-status')
  return res.data
}

export const getJudgeWorkload = async () => {
  const res = await api.get('/dashboard/judge-workload')
  return res.data
}

export const getUpcomingHearings = async () => {
  const res = await api.get('/dashboard/upcoming-hearings')
  return res.data
}

export const getCaseTypeStats = async () => {
  const res = await api.get('/dashboard/case-types')
  return res.data
}

export const getCasePriorityStats = async () => {
  const res = await api.get('/dashboard/case-priority')
  return res.data
}

export const getRecentCases = async () => {
  const res = await api.get('/dashboard/recent-cases')
  return res.data
}

export const getRecentDocuments = async () => {
  const res = await api.get('/dashboard/recent-documents')
  return res.data
}

export const getDashboardOverview = async () => {
  const res = await api.get('/dashboard/overview')
  return res.data
}
