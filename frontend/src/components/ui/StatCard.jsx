import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

const colorMap = {
  blue: 'from-blue-500/10 to-blue-600/5 border-blue-100',
  amber: 'from-amber-500/10 to-amber-600/5 border-amber-100',
  green: 'from-emerald-500/10 to-emerald-600/5 border-emerald-100',
  purple: 'from-violet-500/10 to-violet-600/5 border-violet-100',
  red: 'from-red-500/10 to-red-600/5 border-red-100',
}

const iconBg = {
  blue: 'bg-blue-100 text-blue-600',
  amber: 'bg-amber-100 text-amber-600',
  green: 'bg-emerald-100 text-emerald-600',
  purple: 'bg-violet-100 text-violet-600',
  red: 'bg-red-100 text-red-600',
}

export default function StatCard({ icon: Icon, label, value, trend, trendLabel, color = 'blue', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className={`stat-card bg-gradient-to-br ${colorMap[color]} border`}
    >
      <div className="flex items-start justify-between">
        <div className={`p-3 rounded-xl ${iconBg[color]}`}>
          <Icon className="w-5 h-5" />
        </div>
        {trend !== undefined && (
          <span className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${
            trend > 0 ? 'text-emerald-600 bg-emerald-50' :
            trend < 0 ? 'text-red-600 bg-red-50' :
            'text-slate-500 bg-slate-100'
          }`}>
            {trend > 0 ? <TrendingUp className="w-3 h-3" /> :
             trend < 0 ? <TrendingDown className="w-3 h-3" /> :
             <Minus className="w-3 h-3" />}
            {Math.abs(trend)}%
          </span>
        )}
      </div>
      <div className="mt-4">
        <div className="text-3xl font-bold font-display text-slate-800">
          {value ?? <span className="text-slate-300 text-xl">—</span>}
        </div>
        <div className="text-sm text-slate-500 mt-1 font-medium">{label}</div>
        {trendLabel && (
          <div className="text-xs text-slate-400 mt-0.5">{trendLabel}</div>
        )}
      </div>
    </motion.div>
  )
}
