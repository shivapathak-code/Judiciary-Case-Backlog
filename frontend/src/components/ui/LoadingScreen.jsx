import { Scale } from 'lucide-react'
import { motion } from 'framer-motion'

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 bg-slate-900 flex items-center justify-center z-50">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center gap-4"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
          className="w-12 h-12 bg-amber-500/20 border border-amber-500/40 rounded-2xl flex items-center justify-center"
        >
          <Scale className="w-6 h-6 text-amber-400" />
        </motion.div>
        <div className="text-slate-400 text-sm font-medium">Loading JusticeTrack...</div>
      </motion.div>
    </div>
  )
}

export function TableSkeleton({ rows = 5, cols = 6 }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, i) => (
        <tr key={i}>
          {Array.from({ length: cols }).map((_, j) => (
            <td key={j} className="px-4 py-3 border-b border-slate-50">
              <div className="h-4 bg-slate-100 rounded-lg animate-pulse" style={{ width: `${60 + Math.random() * 40}%` }} />
            </td>
          ))}
        </tr>
      ))}
    </>
  )
}

export function CardSkeleton({ className = '' }) {
  return (
    <div className={`card p-6 animate-pulse ${className}`}>
      <div className="h-4 bg-slate-100 rounded-lg w-1/3 mb-4" />
      <div className="h-8 bg-slate-100 rounded-lg w-1/2 mb-2" />
      <div className="h-3 bg-slate-100 rounded-lg w-2/3" />
    </div>
  )
}

export function Spinner({ size = 'md' }) {
  const s = { sm: 'w-4 h-4', md: 'w-6 h-6', lg: 'w-8 h-8' }
  return (
    <div className={`${s[size]} border-2 border-slate-200 border-t-amber-500 rounded-full animate-spin`} />
  )
}
