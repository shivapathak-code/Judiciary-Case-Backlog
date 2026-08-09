import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { FileText, Clock, CheckCircle, AlertTriangle, Upload, Folder, BookOpen, Zap } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { Link } from 'react-router-dom'
import { getDashboardStats } from '@/api/dashboard.api'

export default function ClerkDashboard() {
  const { user } = useAuth()

  const { data: statsData } = useQuery({
    queryKey: ['dashboard-stats-clerk'],
    queryFn: getDashboardStats,
  })

  const stats = statsData?.data || {}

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
      <div className="bg-gradient-to-r from-green-900/50 to-slate-900 border-b border-slate-800 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl font-bold text-white mb-2">📋 Clerk Dashboard</h1>
            <p className="text-slate-400">Case documentation and filing management - <span className="text-green-400 font-semibold">{user?.fullName}</span></p>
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
            icon={FileText} 
            label="Total Documents" 
            value={stats.totalDocuments ?? 0} 
            color="text-blue-400"
            subtext="Total submitted"
          />
          <StatBoxDark 
            icon={Clock} 
            label="Pending Cases" 
            value={stats.pendingCases ?? 0} 
            color="text-amber-400"
            subtext="Awaiting review"
          />
          <StatBoxDark 
            icon={CheckCircle} 
            label="Total Cases" 
            value={stats.totalCases ?? 0} 
            color="text-green-400"
            subtext="Filed cases"
          />
          <StatBoxDark 
            icon={AlertTriangle} 
            label="Hearings Scheduled" 
            value={stats.hearingScheduled ?? stats.totalHearings ?? 0} 
            color="text-red-400"
            subtext="Upcoming hearings"
          />
        </motion.div>

        {/* Main Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Case Filing */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700"
          >
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-400" />
              Case Filing
            </h3>
            <div className="space-y-3">
              <Link to="/cases" className="block p-4 bg-gradient-to-br from-blue-900/30 to-slate-900 rounded-lg border border-blue-800/50 hover:border-blue-700 transition-all">
                <p className="font-semibold text-blue-300">📝 File New Case</p>
                <p className="text-sm text-slate-400 mt-1">Create and submit a new case</p>
              </Link>
              <Link to="/cases" className="block p-4 bg-gradient-to-br from-slate-800/50 to-slate-900 rounded-lg border border-slate-700 hover:border-slate-600 transition-all">
                <p className="font-semibold text-slate-300">👁️ View All Cases</p>
                <p className="text-sm text-slate-400 mt-1">Access all filed cases</p>
              </Link>
            </div>
          </motion.div>

          {/* Document Management */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700"
          >
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Folder className="w-5 h-5 text-green-400" />
              Document Management
            </h3>
            <div className="space-y-3">
              <Link to="/documents" className="block p-4 bg-gradient-to-br from-green-900/30 to-slate-900 rounded-lg border border-green-800/50 hover:border-green-700 transition-all">
                <p className="font-semibold text-green-300">⬆️ Upload Documents</p>
                <p className="text-sm text-slate-400 mt-1">Add new case documents</p>
              </Link>
              <Link to="/documents" className="block p-4 bg-gradient-to-br from-slate-800/50 to-slate-900 rounded-lg border border-slate-700 hover:border-slate-600 transition-all">
                <p className="font-semibold text-slate-300">📚 Document Library</p>
                <p className="text-sm text-slate-400 mt-1">Access all documents</p>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Filing Guidelines */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700"
        >
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-purple-400" />
            Filing Guidelines
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-gradient-to-br from-amber-900/30 to-slate-900 rounded-lg border border-amber-800/50">
              <h4 className="font-semibold text-amber-300 mb-2">📄 Documentation Required</h4>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>✓ Case petition</li>
                <li>✓ Supporting documents</li>
                <li>✓ Party information</li>
                <li>✓ Required annexures</li>
              </ul>
            </div>
            <div className="p-4 bg-gradient-to-br from-blue-900/30 to-slate-900 rounded-lg border border-blue-800/50">
              <h4 className="font-semibold text-blue-300 mb-2">📁 File Formats Accepted</h4>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>✓ PDF (.pdf)</li>
                <li>✓ Word (.docx)</li>
                <li>✓ Images (.jpg, .png)</li>
                <li>✓ Text (.txt)</li>
              </ul>
            </div>
            <div className="p-4 bg-gradient-to-br from-green-900/30 to-slate-900 rounded-lg border border-green-800/50">
              <h4 className="font-semibold text-green-300 mb-2">⚡ Submission Tips</h4>
              <ul className="text-sm text-slate-300 space-y-1">
                <li>✓ Keep files under 10MB</li>
                <li>✓ Use clear naming</li>
                <li>✓ Verify before submit</li>
                <li>✓ Check validity</li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Important Notes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-red-900/30 to-slate-900 rounded-xl p-6 border border-red-800/50"
        >
          <h3 className="text-lg font-bold text-red-300 mb-3 flex items-center gap-2">
            <Zap className="w-5 h-5" />
            Important Reminders
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-slate-300">
            <p>⚠️ All documents must be properly formatted and legible</p>
            <p>⚠️ Ensure all required fields are filled before filing</p>
            <p>⚠️ Keep backup copies of all filed documents</p>
            <p>⚠️ Follow court filing deadlines strictly</p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
