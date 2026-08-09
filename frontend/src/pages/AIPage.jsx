import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Bot, Sparkles, FileText, Calendar, MessageSquare, Upload, ArrowRight, CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useMutation } from '@tanstack/react-query'
import { summarizeFile } from '@/api/ai.api'
import toast from 'react-hot-toast'
import { Spinner } from '@/components/ui/LoadingScreen'

export default function AIPage() {
  const [selectedFile, setSelectedFile] = useState(null)
  const [fileSummaryResult, setFileSummaryResult] = useState(null)
  const fileRef = useRef()

  const { mutate: runFileSummarize, isPending } = useMutation({
    mutationFn: (file) => {
      const fd = new FormData()
      fd.append('file', file)
      return summarizeFile(fd)
    },
    onSuccess: (res) => {
      toast.success('Document summarized successfully!')
      setFileSummaryResult(res.data?.data?.summary || res.data?.summary || res.summary || res.data || 'Summary generated successfully.')
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || 'Failed to summarize document')
    },
  })

  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (file) {
      setSelectedFile(file)
      setFileSummaryResult(null)
    }
  }

  return (
    <div className="page-container space-y-8">
      {/* Top Banner */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="relative overflow-hidden bg-gradient-to-r from-violet-900 via-purple-900 to-slate-900 rounded-3xl p-8 text-white border border-white/10 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/20 rounded-full text-violet-300 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" /> Powered by Google Gemini AI
          </div>
          <h1 className="text-3xl font-bold font-display leading-tight">
            Judicial Intelligence & Case Analytics Suite
          </h1>
          <p className="text-purple-200 text-sm mt-2 leading-relaxed">
            Automate case summarization, priority predictions, hearing schedule optimizations, and document Q&A using advanced AI models.
          </p>
        </div>
      </motion.div>

      {/* Feature Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {[
          {
            title: 'Case Summarizer',
            desc: 'Extract key case facts, legal issues, plaintiff & defendant claims automatically.',
            icon: FileText,
            color: 'from-blue-500 to-indigo-600',
          },
          {
            title: 'Priority Predictor',
            desc: 'AI evaluates urgency, severity, and backlog history to assign priority levels.',
            icon: Sparkles,
            color: 'from-amber-500 to-orange-600',
          },
          {
            title: 'Hearing Recs',
            desc: 'Optimal court room & schedule suggestions based on judge workload.',
            icon: Calendar,
            color: 'from-emerald-500 to-teal-600',
          },
          {
            title: 'Case Q&A Assistant',
            desc: 'Ask direct questions about specific cases and get instant AI citations.',
            icon: MessageSquare,
            color: 'from-violet-500 to-purple-600',
          },
        ].map((feat, i) => (
          <motion.div
            key={feat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * i }}
            className="card p-6 flex flex-col justify-between hover:shadow-lg transition-all border-slate-100"
          >
            <div>
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feat.color} text-white flex items-center justify-center mb-4 shadow-md`}>
                <feat.icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-800 text-lg font-display">{feat.title}</h3>
              <p className="text-slate-500 text-sm mt-2 leading-relaxed">{feat.desc}</p>
            </div>
            <Link to="/cases" className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 hover:text-amber-700">
              Try on Cases <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Standalone File Summarizer Tool */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="card p-8 border-violet-100 bg-gradient-to-b from-white to-violet-50/30">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-violet-100 text-violet-600 flex items-center justify-center">
            <Upload className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-bold text-slate-800 text-lg font-display">Instant PDF / Document Summarizer</h2>
            <p className="text-slate-500 text-xs">Upload any legal PDF document to receive an immediate AI summary</p>
          </div>
        </div>

        <div className="space-y-4">
          <div
            onClick={() => fileRef.current?.click()}
            className="border-2 border-dashed border-violet-200 hover:border-violet-400 bg-white rounded-2xl p-8 text-center cursor-pointer transition-all group"
          >
            <input type="file" ref={fileRef} onChange={handleFileChange} accept=".pdf,.png,.jpg,.jpeg" className="hidden" />
            <div className="w-12 h-12 rounded-full bg-violet-50 text-violet-600 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
              <FileText className="w-6 h-6" />
            </div>
            {selectedFile ? (
              <div className="flex items-center justify-center gap-2 text-violet-700 font-semibold text-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                {selectedFile.name} ({(selectedFile.size / 1024).toFixed(1)} KB)
              </div>
            ) : (
              <div>
                <p className="text-sm font-semibold text-slate-700">Click or drag & drop PDF document here</p>
                <p className="text-xs text-slate-400 mt-1">Supports PDF, PNG, JPG, JPEG up to 10MB</p>
              </div>
            )}
          </div>

          <div className="flex justify-end">
            <button
              onClick={() => selectedFile && runFileSummarize(selectedFile)}
              disabled={!selectedFile || isPending}
              className="btn-ai text-sm px-6 py-3"
            >
              {isPending ? (
                <><Spinner size="sm" /> Analyzing Document...</>
              ) : (
                <><Sparkles className="w-4 h-4" /> Summarize Document</>
              )}
            </button>
          </div>

          {/* Result Output */}
          {fileSummaryResult && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6 bg-white border border-violet-200 rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-3 text-violet-700 font-bold font-display text-sm">
                <Sparkles className="w-4 h-4" /> AI Generated Summary Result:
              </div>
              <div className="text-slate-700 text-sm leading-relaxed whitespace-pre-line bg-slate-50 p-4 rounded-xl border border-slate-100">
                {fileSummaryResult}
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  )
}
