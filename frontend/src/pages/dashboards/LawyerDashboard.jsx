import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { Briefcase, FileText, Calendar, Lightbulb, TrendingUp, AlertCircle, CheckCircle2, Clock } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { Link } from 'react-router-dom'
import { getCases } from '@/api/cases.api'
import { getHearings } from '@/api/hearings.api'

export default function LawyerDashboard() {
  const { user } = useAuth()

  const { data: casesData } = useQuery({
    queryKey: ['cases-lawyer'],
    queryFn: () => getCases(),
  })

  const { data: hearingsData } = useQuery({
    queryKey: ['hearings-lawyer'],
    queryFn: () => getHearings(),
  })

  const rawCases = casesData?.data?.cases || casesData?.data || []
  const cases = Array.isArray(rawCases) ? rawCases : []
  const rawHearings = hearingsData?.data || []
  const hearings = Array.isArray(rawHearings) ? rawHearings : []
  const activeCases = cases.filter(c => c.status !== 'Closed').length
  const upcomingHearings = hearings.filter(h => new Date(h.hearingDate) > new Date()).length

  const StatBoxDark = ({ icon: Icon, label, value, color, subtext }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700 hover:border-slate-600 transition-all"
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
      <div className="bg-gradient-to-r from-indigo-900/50 to-slate-900 border-b border-slate-800 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl font-bold text-white mb-2">⚖️ Lawyer Dashboard</h1>
            <p className="text-slate-400">Manage cases and legal proceedings - <span className="text-indigo-400 font-semibold">{user?.fullName}</span></p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        
        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          <StatBoxDark 
            icon={Briefcase} 
            label="Active Cases" 
            value={activeCases} 
            color="text-blue-400"
            subtext="Ongoing cases"
          />
          <StatBoxDark 
            icon={Calendar} 
            label="Upcoming Hearings" 
            value={upcomingHearings} 
            color="text-amber-400"
            subtext="Next 30 days"
          />
          <StatBoxDark 
            icon={CheckCircle2} 
            label="Closed Cases" 
            value={cases.filter(c => c.status === 'Closed').length} 
            color="text-green-400"
            subtext="Concluded matters"
          />
          <StatBoxDark 
            icon={TrendingUp} 
            label="Success Rate" 
            value={cases.length > 0 ? Math.round((cases.filter(c => c.status === 'Resolved').length / cases.length) * 100) + '%' : '0%'} 
            color="text-purple-400"
            subtext="Resolved cases"
          />
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Active Cases */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-2 bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-blue-400" />
                My Cases
              </h3>
              <Link to="/cases" className="text-blue-400 text-sm hover:text-blue-300">View All →</Link>
            </div>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {cases.length > 0 ? (
                cases.slice(0, 5).map(c => (
                  <Link key={c._id} to={`/cases/${c._id}`}>
                    <div className="p-3 bg-gradient-to-r from-slate-800/50 to-slate-900/50 rounded-lg border border-slate-700 hover:border-slate-600 transition-all">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-semibold text-white">{c.caseNumber}</p>
                          <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">{c.description}</p>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                          c.status === 'Resolved' ? 'bg-green-900/50 text-green-300' :
                          c.status === 'Pending' ? 'bg-red-900/50 text-red-300' :
                          c.status === 'Hearing Scheduled' ? 'bg-purple-900/50 text-purple-300' :
                          'bg-slate-700 text-slate-300'
                        }`}>
                          {c.status}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))
              ) : (
                <p className="text-slate-400 text-center py-6">No active cases</p>
              )}
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700"
          >
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-yellow-400" />
              Quick Actions
            </h3>
            <div className="space-y-3">
              <Link to="/cases" className="block p-3 bg-gradient-to-br from-blue-900/30 to-slate-900 rounded-lg border border-blue-800/50 hover:border-blue-700 transition-all">
                <p className="font-semibold text-blue-300 text-sm">📝 New Case</p>
              </Link>
              <Link to="/hearings" className="block p-3 bg-gradient-to-br from-amber-900/30 to-slate-900 rounded-lg border border-amber-800/50 hover:border-amber-700 transition-all">
                <p className="font-semibold text-amber-300 text-sm">📅 Hearings</p>
              </Link>
              <Link to="/documents" className="block p-3 bg-gradient-to-br from-green-900/30 to-slate-900 rounded-lg border border-green-800/50 hover:border-green-700 transition-all">
                <p className="font-semibold text-green-300 text-sm">📄 Documents</p>
              </Link>
              <Link to="/ai" className="block p-3 bg-gradient-to-br from-purple-900/30 to-slate-900 rounded-lg border border-purple-800/50 hover:border-purple-700 transition-all">
                <p className="font-semibold text-purple-300 text-sm">🤖 AI Assistant</p>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Hearings & Documents */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Upcoming Hearings */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Calendar className="w-5 h-5 text-amber-400" />
                Upcoming Hearings
              </h3>
              <Link to="/hearings" className="text-amber-400 text-sm hover:text-amber-300">View All →</Link>
            </div>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {hearings.filter(h => new Date(h.hearingDate) > new Date()).slice(0, 4).length > 0 ? (
                hearings.filter(h => new Date(h.hearingDate) > new Date()).slice(0, 4).map(h => (
                  <div key={h._id} className="p-3 bg-gradient-to-r from-amber-900/20 to-slate-900/50 rounded-lg border border-amber-800/30">
                    <p className="font-semibold text-white text-sm">{h.caseNumber}</p>
                    <p className="text-xs text-slate-400 mt-0.5">📅 {new Date(h.hearingDate).toLocaleDateString()}</p>
                  </div>
                ))
              ) : (
                <p className="text-slate-400 text-center py-6 text-sm">No upcoming hearings</p>
              )}
            </div>
          </motion.div>

          {/* AI Legal Assistant */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700"
          >
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-yellow-400" />
              AI Legal Assistant
            </h3>
            <div className="space-y-3">
              <p className="text-slate-300 text-sm">
                Get instant legal insights and case summaries powered by AI
              </p>
              <div className="p-3 bg-gradient-to-r from-yellow-900/20 to-slate-900/50 rounded-lg border border-yellow-800/30">
                <p className="text-yellow-300 text-sm font-medium">✨ Key Features</p>
                <ul className="text-xs text-slate-400 mt-2 space-y-1">
                  <li>• Case summarization</li>
                  <li>• Document analysis</li>
                  <li>• Legal recommendations</li>
                </ul>
              </div>
              <Link to="/ai" className="block w-full text-center py-2 bg-gradient-to-r from-yellow-600 to-yellow-700 hover:from-yellow-500 hover:to-yellow-600 rounded-lg font-semibold text-white transition-all">
                Open AI Assistant
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Quick Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-indigo-900/30 to-slate-900 rounded-xl p-6 border border-indigo-800/50"
        >
          <h3 className="text-lg font-bold text-indigo-300 mb-3 flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            Quick Tips for Better Case Management
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm text-slate-300">
            <p>💡 Keep client details updated for better case tracking</p>
            <p>📅 Set calendar reminders for hearing dates</p>
            <p>📄 Upload all relevant documents promptly</p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
