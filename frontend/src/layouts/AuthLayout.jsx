import { Outlet } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Scale } from 'lucide-react'

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-navy-900 to-slate-800 flex">
      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-1/2 flex-col items-center justify-center p-12 relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-16 h-16 bg-amber-500/20 border border-amber-500/30 rounded-2xl flex items-center justify-center">
              <Scale className="w-8 h-8 text-amber-400" />
            </div>
            <div className="text-left">
              <h1 className="text-3xl font-bold text-white font-display">JusticeTrack</h1>
              <p className="text-slate-400 text-sm">Judiciary Case Management</p>
            </div>
          </div>

          <h2 className="text-4xl font-bold text-white mb-4 font-display leading-tight">
            Manage Cases<br />
            <span className="text-amber-400">Efficiently & Smartly</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-md mx-auto">
            A powerful AI-enhanced platform for judiciary case tracking, hearing management, and document organization.
          </p>

          <div className="mt-12 grid grid-cols-3 gap-6">
            {[
              { icon: '📁', label: 'Case Tracking', desc: 'Full case lifecycle' },
              { icon: '🤖', label: 'AI Assistant', desc: 'Gemini-powered' },
              { icon: '📅', label: 'Hearings', desc: 'Smart scheduling' },
            ].map((feat) => (
              <div key={feat.label} className="bg-white/5 border border-white/10 rounded-2xl p-4 text-center">
                <div className="text-3xl mb-2">{feat.icon}</div>
                <div className="text-white font-semibold text-sm">{feat.label}</div>
                <div className="text-slate-500 text-xs mt-1">{feat.desc}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <Scale className="w-6 h-6 text-amber-400" />
            <span className="text-white font-bold text-xl font-display">JusticeTrack</span>
          </div>
          <Outlet />
        </div>
      </div>
    </div>
  )
}
