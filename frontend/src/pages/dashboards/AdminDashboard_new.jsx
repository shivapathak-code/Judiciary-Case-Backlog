import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { FolderOpen, Clock, CheckCircle, Users, TrendingUp, BarChart3 } from 'lucide-react'
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { useAuth } from '@/context/AuthContext'
import { getDashboardStats, getMonthlyCaseTrends, getCaseStatusStats, getJudgeWorkload } from '@/api/dashboard.api'

const STATUS_COLORS = {
  'Pending': '#ef4444',
  'Under Review': '#3b82f6',
  'Hearing Scheduled': '#8b5cf6',
  'In Progress': '#f97316',
  'Resolved': '#10b981',
  'Closed': '#6b7280',
}

export default function AdminDashboard() {
  const { user } = useAuth()

  const { data: statsData } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: getDashboardStats,
  })

  const { data: trendsData } = useQuery({
    queryKey: ['monthly-trends'],
    queryFn: getMonthlyCaseTrends,
  })

  const { data: statusData } = useQuery({
    queryKey: ['case-status'],
    queryFn: getCaseStatusStats,
  })

  const { data: judgeData } = useQuery({
    queryKey: ['judge-workload'],
    queryFn: getJudgeWorkload,
  })

  const stats = statsData?.data || {}
  const trends = trendsData?.data || []
  const statusStats = statusData?.data || []
  const judges = judgeData?.data || []

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null
    return (
      <div className="bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 shadow-xl">
        <p className="text-slate-400 text-xs mb-1">{label}</p>
        {payload.map((p, i) => (
          <p key={i} className="text-sm font-semibold text-slate-100" style={{ color: p.color }}>
            {p.name}: {p.value}
          </p>
        ))}
      </div>
    )
  }

  const StatBoxDark = ({ icon: Icon, label, value, color, trend }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700 hover:border-slate-600 transition-all"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-slate-400 text-sm font-medium">{label}</p>
          <h3 className="text-3xl font-bold text-white mt-2">{value}</h3>
          {trend && <p className="text-xs text-green-400 mt-1">↑ {trend} this month</p>}
        </div>
        <Icon className={`w-8 h-8 ${color}`} />
      </div>
    </motion.div>
  )

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-900/50 to-slate-900 border-b border-slate-800 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl font-bold text-white mb-2">🛠️ Admin Dashboard</h1>
            <p className="text-slate-400">System overview and management - <span className="text-purple-400 font-semibold">{user?.fullName}</span></p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        
        {/* System Statistics */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          <StatBoxDark 
            icon={FolderOpen} 
            label="Total Cases" 
            value={stats.totalCases ?? 0} 
            color="text-blue-400"
          />
          <StatBoxDark 
            icon={Clock} 
            label="Pending Cases" 
            value={stats.pendingCases ?? 0} 
            color="text-amber-400"
          />
          <StatBoxDark 
            icon={CheckCircle} 
            label="Resolved Cases" 
            value={stats.resolvedCases ?? 0} 
            color="text-green-400"
          />
          <StatBoxDark 
            icon={Users} 
            label="Total Judges" 
            value={judges.length ?? 0} 
            color="text-purple-400"
          />
        </motion.div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Monthly Trends */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700"
          >
            <div className="mb-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-400" />
                Monthly Case Trends
              </h3>
              <p className="text-slate-400 text-xs mt-0.5">Cases filed & resolved per month</p>
            </div>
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
                  <Tooltip content={<CustomTooltip />} />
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

          {/* Judge Workload */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700"
          >
            <div className="mb-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-blue-400" />
                Judge Workload
              </h3>
              <p className="text-slate-400 text-xs mt-0.5">Cases assigned per judge</p>
            </div>
            {judges.length > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <BarChart
                  data={judges.slice(0, 5).map(j => ({
                    ...j,
                    displayName: (j.name || j.fullName || 'Judge').split(' ')[0]
                  }))}
                  margin={{ top: 5, right: 10, left: 0, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
                  <XAxis dataKey="displayName" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="assignedCases" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-64 flex items-center justify-center text-slate-400">
                <p>No judge data available</p>
              </div>
            )}
          </motion.div>
        </div>

        {/* Case Status Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700"
        >
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-yellow-400" />
            Case Status Distribution
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {statusStats.length > 0 ? (
              <>
                <div className="lg:col-span-1">
                  <ResponsiveContainer width="100%" height={220}>
                    <PieChart>
                      <Pie
                        data={statusStats}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ status, count }) => `${count}`}
                        outerRadius={70}
                        fill="#8884d8"
                        dataKey="count"
                        nameKey="status"
                      >
                        {statusStats.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={STATUS_COLORS[entry.status] || '#6b7280'} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="lg:col-span-2">
                  <div className="space-y-3">
                    {statusStats.map((s, i) => (
                      <div key={i} className="flex items-center justify-between p-3 bg-slate-900/50 rounded-lg border border-slate-700">
                        <div className="flex items-center gap-3">
                          <div className="w-4 h-4 rounded-full" style={{ backgroundColor: STATUS_COLORS[s.status] || '#6b7280' }} />
                          <span className="text-slate-300 font-medium">{s.status}</span>
                        </div>
                        <span className="text-white font-bold text-lg">{s.count}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <div className="col-span-3 h-64 flex items-center justify-center text-slate-400">
                <p>No status data available</p>
              </div>
            )}
          </div>
        </motion.div>

        {/* Judge List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl border border-slate-700 overflow-hidden"
        >
          <div className="px-6 py-4 border-b border-slate-700 flex items-center gap-2">
            <Users className="w-5 h-5 text-cyan-400" />
            <h3 className="text-lg font-bold text-white">Judge Management</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-900/50">
                <tr className="border-b border-slate-700">
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-300">Judge Name</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-slate-300">Email</th>
                  <th className="px-6 py-3 text-center text-sm font-semibold text-slate-300">Assigned</th>
                  <th className="px-6 py-3 text-center text-sm font-semibold text-slate-300">Pending</th>
                  <th className="px-6 py-3 text-center text-sm font-semibold text-slate-300">Resolved</th>
                </tr>
              </thead>
              <tbody>
                {judges.map((judge) => (
                  <tr key={judge.judgeId} className="border-b border-slate-700/50 hover:bg-slate-800/50 transition-colors">
                    <td className="px-6 py-4 font-semibold text-white">{judge.fullName}</td>
                    <td className="px-6 py-4 text-slate-400 text-sm">{judge.email}</td>
                    <td className="px-6 py-4 text-center font-bold text-blue-400">{judge.assignedCases}</td>
                    <td className="px-6 py-4 text-center font-bold text-amber-400">{judge.pendingCases}</td>
                    <td className="px-6 py-4 text-center font-bold text-green-400">{judge.resolvedCases}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
