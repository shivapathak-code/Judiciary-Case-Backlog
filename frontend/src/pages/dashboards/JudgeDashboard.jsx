import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { FolderOpen, Clock, CheckCircle, AlertTriangle, Calendar, BarChart3, FileText, Users, TrendingUp, Zap } from 'lucide-react'
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts'
import { useAuth } from '@/context/AuthContext'
import { Link } from 'react-router-dom'
import { getDashboardStats, getCaseStatusStats, getJudgeWorkload, getMonthlyCaseTrends, getRecentCases } from '@/api/dashboard.api'

const STATUS_COLORS = {
  'Pending': '#ef4444',
  'Under Review': '#3b82f6',
  'Hearing Scheduled': '#8b5cf6',
  'In Progress': '#f97316',
  'Resolved': '#10b981',
  'Closed': '#6b7280',
}

const PRIORITY_COLORS = {
  'Low': '#6b7280',
  'Medium': '#3b82f6',
  'High': '#f97316',
  'Critical': '#ef4444',
}

export default function JudgeDashboard() {
  const { user } = useAuth()

  const { data: statsData, isLoading: statsLoading } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: getDashboardStats,
  })

  const { data: statusData } = useQuery({
    queryKey: ['case-status'],
    queryFn: getCaseStatusStats,
  })

  const { data: judgeData } = useQuery({
    queryKey: ['judge-workload'],
    queryFn: getJudgeWorkload,
  })

  const { data: trendsData } = useQuery({
    queryKey: ['monthly-trends'],
    queryFn: getMonthlyCaseTrends,
  })

  const { data: recentCasesData } = useQuery({
    queryKey: ['recent-cases'],
    queryFn: getRecentCases,
  })

  const stats = statsData?.data || {}
  const statusStats = statusData?.data || []
  const judges = judgeData?.data || []
  const trends = trendsData?.data || []
  const recentCasesRaw = recentCasesData?.data?.cases || recentCasesData?.data || []
  const recentCases = Array.isArray(recentCasesRaw) ? recentCasesRaw : []
  
  // Get current judge's workload safely matching by ID or email
  const currentJudgeWorkload = judges.find(j => 
    (j.judgeId && (j.judgeId.toString() === user?.id?.toString() || j.judgeId.toString() === user?._id?.toString())) ||
    (j.email && user?.email && j.email.toLowerCase() === user.email.toLowerCase())
  ) || {
    assignedCases: 0,
    pendingCases: 0,
    resolvedCases: 0,
  }

  // Workload counts: use specific judge workload if > 0, otherwise fallback to system overview stats
  const assignedCasesCount = currentJudgeWorkload.assignedCases > 0 
    ? currentJudgeWorkload.assignedCases 
    : (stats.totalCases ?? recentCases.length ?? 0)

  const pendingCasesCount = currentJudgeWorkload.assignedCases > 0 
    ? currentJudgeWorkload.pendingCases 
    : (stats.pendingCases ?? recentCases.filter(c => c.status !== 'Resolved' && c.status !== 'Closed').length ?? 0)

  const resolvedCasesCount = currentJudgeWorkload.assignedCases > 0 
    ? currentJudgeWorkload.resolvedCases 
    : (stats.resolvedCases ?? recentCases.filter(c => c.status === 'Resolved' || c.status === 'Closed').length ?? 0)

  // Calculate completion percentage & pending rate
  const completionRate = assignedCasesCount > 0 
    ? Math.round((resolvedCasesCount / assignedCasesCount) * 100) 
    : 0

  const pendingRate = assignedCasesCount > 0 
    ? Math.round((pendingCasesCount / assignedCasesCount) * 100) 
    : 0

  const StatBoxDark = ({ icon: Icon, label, value, color, subtext }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700 hover:border-slate-600 transition-all hover:shadow-lg"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-slate-400 text-sm font-medium">{label}</p>
          <h3 className="text-3xl font-bold text-white mt-2">{value}</h3>
          {subtext && <p className="text-xs text-slate-500 mt-1">{subtext}</p>}
        </div>
        <Icon className={`w-8 h-8 ${color}`} />
      </div>
    </motion.div>
  )

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900/50 to-slate-900 border-b border-slate-800 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl font-bold text-white mb-2">⚖️ Judge Dashboard</h1>
            <p className="text-slate-400">Welcome back, <span className="text-blue-400 font-semibold">{user?.fullName}</span></p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        
        {/* Main Stats Cards */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          <StatBoxDark 
            icon={FolderOpen} 
            label="Assigned Cases" 
            value={assignedCasesCount} 
            color="text-blue-400"
            subtext="Total cases"
          />
          <StatBoxDark 
            icon={Clock} 
            label="Pending Cases" 
            value={pendingCasesCount} 
            color="text-amber-400"
            subtext="Awaiting resolution"
          />
          <StatBoxDark 
            icon={CheckCircle} 
            label="Resolved Cases" 
            value={resolvedCasesCount} 
            color="text-green-400"
            subtext={`${completionRate}% completion`}
          />
          <StatBoxDark 
            icon={TrendingUp} 
            label="Completion Rate" 
            value={`${completionRate}%`} 
            color="text-purple-400"
            subtext="Case resolution"
          />
        </motion.div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Case Status Pie Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700 col-span-1"
          >
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-blue-400" />
              Case Status
            </h3>
            {statusStats.length > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={statusStats}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ status, count }) => `${status}: ${count}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="count"
                    nameKey="status"
                  >
                    {statusStats.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={STATUS_COLORS[entry.status] || '#6b7280'} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }}
                    formatter={(value) => value}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-64 flex items-center justify-center text-slate-400">
                <p>No case data available</p>
              </div>
            )}
          </motion.div>

          {/* Monthly Trends */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700 col-span-2"
          >
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-400" />
              Monthly Trends
            </h3>
            {trends.length > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={trends}>
                  <defs>
                    <linearGradient id="colorFiled" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.5} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorResolved" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.5} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                  <XAxis dataKey="month" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }}
                  />
                  <Legend />
                  <Area type="monotone" dataKey="filed" stroke="#3b82f6" fill="url(#colorFiled)" name="Filed" />
                  <Area type="monotone" dataKey="resolved" stroke="#10b981" fill="url(#colorResolved)" name="Resolved" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-64 flex items-center justify-center text-slate-400">
                <p>No trend data available</p>
              </div>
            )}
          </motion.div>
        </div>

        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Zap className="w-5 h-5 text-yellow-400" />
              Performance Metrics
            </h3>
            <span className="text-2xl font-bold text-purple-400">{completionRate}%</span>
          </div>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-300">Case Resolution Rate</span>
                <span className="text-blue-400 font-semibold">{completionRate}%</span>
              </div>
              <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-blue-400 rounded-full transition-all duration-500"
                  style={{ width: `${completionRate}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-300">Workload Balance</span>
                <span className="text-amber-400 font-semibold">
                  {pendingRate}% Pending
                </span>
              </div>
              <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 to-amber-400 rounded-full transition-all duration-500"
                  style={{ width: `${pendingRate}%` }}
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            className="bg-gradient-to-br from-blue-900/50 to-slate-900 rounded-xl p-6 border border-blue-800/50 hover:border-blue-700 cursor-pointer transition-all"
          >
            <div className="flex items-center gap-3 mb-3">
              <FolderOpen className="w-6 h-6 text-blue-400" />
              <h3 className="text-lg font-bold text-white">My Cases</h3>
            </div>
            <p className="text-slate-400 text-sm mb-4">Review all assigned cases</p>
            <Link to="/cases" className="text-blue-400 hover:text-blue-300 font-medium text-sm">
              View Cases →
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            className="bg-gradient-to-br from-purple-900/50 to-slate-900 rounded-xl p-6 border border-purple-800/50 hover:border-purple-700 cursor-pointer transition-all"
          >
            <div className="flex items-center gap-3 mb-3">
              <Calendar className="w-6 h-6 text-purple-400" />
              <h3 className="text-lg font-bold text-white">Hearings</h3>
            </div>
            <p className="text-slate-400 text-sm mb-4">Manage scheduled hearings</p>
            <Link to="/hearings" className="text-purple-400 hover:text-purple-300 font-medium text-sm">
              View Hearings →
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -5 }}
            className="bg-gradient-to-br from-green-900/50 to-slate-900 rounded-xl p-6 border border-green-800/50 hover:border-green-700 cursor-pointer transition-all"
          >
            <div className="flex items-center gap-3 mb-3">
              <Zap className="w-6 h-6 text-green-400" />
              <h3 className="text-lg font-bold text-white">AI Assistance</h3>
            </div>
            <p className="text-slate-400 text-sm mb-4">Get case recommendations</p>
            <Link to="/ai" className="text-green-400 hover:text-green-300 font-medium text-sm">
              Use AI Tools →
            </Link>
          </motion.div>
        </div>

        {/* Recent Cases Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl border border-slate-700 overflow-hidden"
        >
          <div className="px-6 py-4 border-b border-slate-700 flex items-center gap-2">
            <FileText className="w-5 h-5 text-yellow-400" />
            <h3 className="text-lg font-bold text-white">Recent Cases</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-900/50">
                <tr className="border-b border-slate-700">
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-300">Case Number</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-300">Title</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-300">Type</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-300">Status</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-300">Priority</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-300">Action</th>
                </tr>
              </thead>
              <tbody>
                {recentCases && recentCases.length > 0 ? (
                  recentCases.slice(0, 5).map((c) => (
                    <tr key={c._id} className="border-b border-slate-700/50 hover:bg-slate-800/50 transition-colors">
                      <td className="px-6 py-4 text-sm text-slate-300 font-mono">{c.caseNumber || '—'}</td>
                      <td className="px-6 py-4 text-sm text-white font-medium">{c.caseTitle}</td>
                      <td className="px-6 py-4 text-sm text-slate-400">{c.caseType}</td>
                      <td className="px-6 py-4 text-sm">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          c.status === 'Resolved' ? 'bg-green-900/30 text-green-300' :
                          c.status === 'Pending' ? 'bg-red-900/30 text-red-300' :
                          c.status === 'Hearing Scheduled' ? 'bg-purple-900/30 text-purple-300' :
                          'bg-slate-700 text-slate-300'
                        }`}>
                          {c.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          c.priority === 'Critical' ? 'bg-red-900/30 text-red-300' :
                          c.priority === 'High' ? 'bg-orange-900/30 text-orange-300' :
                          c.priority === 'Medium' ? 'bg-blue-900/30 text-blue-300' :
                          'bg-slate-700 text-slate-300'
                        }`}>
                          {c.priority}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <Link to={`/cases/${c._id}`} className="text-blue-400 hover:text-blue-300 font-medium">
                          View
                        </Link>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="px-6 py-8 text-center text-slate-400">
                      No recent cases
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Quick Stats Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700"
        >
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-cyan-400" />
            System Summary
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="p-3 bg-slate-900/50 rounded-lg">
              <p className="text-slate-400 text-sm">Total Cases</p>
              <p className="text-2xl font-bold text-cyan-400">{stats.totalCases || 0}</p>
            </div>
            <div className="p-3 bg-slate-900/50 rounded-lg">
              <p className="text-slate-400 text-sm">Total Pending</p>
              <p className="text-2xl font-bold text-red-400">{stats.pendingCases || 0}</p>
            </div>
            <div className="p-3 bg-slate-900/50 rounded-lg">
              <p className="text-slate-400 text-sm">Resolved</p>
              <p className="text-2xl font-bold text-green-400">{stats.resolvedCases || 0}</p>
            </div>
            <div className="p-3 bg-slate-900/50 rounded-lg">
              <p className="text-slate-400 text-sm">Hearings</p>
              <p className="text-2xl font-bold text-purple-400">{stats.totalHearings || 0}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
