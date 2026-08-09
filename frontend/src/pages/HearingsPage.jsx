import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { Calendar, Plus } from 'lucide-react'
import toast from 'react-hot-toast'
import { getHearings, createHearing } from '@/api/hearings.api'
import { getCases } from '@/api/cases.api'
import { TableSkeleton } from '@/components/ui/LoadingScreen'
import Modal from '@/components/ui/Modal'
import { Spinner } from '@/components/ui/LoadingScreen'

export default function HearingsPage() {
  const queryClient = useQueryClient()
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState({ caseId: '', hearingDate: '', courtRoom: '', judgeName: '', notes: '' })

  const { data, isLoading } = useQuery({
    queryKey: ['hearings'],
    queryFn: getHearings,
  })

  const { data: casesData } = useQuery({
    queryKey: ['cases-list'],
    queryFn: () => getCases({ limit: 100 }),
  })

  const { mutate, isPending } = useMutation({
    mutationFn: createHearing,
    onSuccess: () => {
      toast.success('Hearing scheduled!')
      setModal(false)
      setForm({ caseId: '', hearingDate: '', courtRoom: '', judgeName: '', notes: '' })
      queryClient.invalidateQueries({ queryKey: ['hearings'] })
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed'),
  })

  const hearings = data?.data || []
  const cases = casesData?.data?.cases || casesData?.data || []

  const getStatusStyle = (status) => {
    const styles = {
      'Scheduled': 'bg-amber-50 text-amber-700 border-amber-200',
      'Completed': 'bg-emerald-50 text-emerald-700 border-emerald-200',
      'Postponed': 'bg-red-50 text-red-700 border-red-200',
      'Cancelled': 'bg-slate-100 text-slate-600 border-slate-200',
    }
    return styles[status] || 'bg-amber-50 text-amber-700 border-amber-200'
  }

  return (
    <div className="page-container">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display text-slate-800">Hearings</h1>
          <p className="text-slate-400 text-sm mt-0.5">Manage and schedule court hearings</p>
        </div>
        <button onClick={() => setModal(true)} className="btn-primary">
          <Plus className="w-4 h-4" /> Schedule Hearing
        </button>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table w-full">
            <thead>
              <tr>
                <th>Case</th>
                <th>Hearing Date</th>
                <th>Court Room</th>
                <th>Judge</th>
                <th>Status</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <TableSkeleton rows={6} cols={6} />
              ) : hearings.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-16 text-center">
                    <div className="flex flex-col items-center gap-3 text-slate-400">
                      <Calendar className="w-10 h-10 opacity-40" />
                      <p className="font-medium">No hearings scheduled</p>
                      <button onClick={() => setModal(true)} className="btn-primary text-sm">
                        Schedule First Hearing
                      </button>
                    </div>
                  </td>
                </tr>
              ) : (
                hearings.map((h, i) => (
                  <tr key={h._id || i}>
                    <td className="font-medium text-slate-700 text-sm">
                      {h.caseId?.caseTitle || h.caseTitle || '—'}
                    </td>
                    <td className="whitespace-nowrap text-sm text-slate-700">
                      <div className="font-medium">{new Date(h.hearingDate).toLocaleDateString()}</div>
                      <div className="text-xs text-slate-400">{new Date(h.hearingDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                    </td>
                    <td className="text-slate-600 text-sm">{h.courtroom || h.courtRoom || 'Court Room 1'}</td>
                    <td className="text-slate-600 text-sm">{h.judgeId?.fullName || h.judgeName || h.judge?.fullName || 'Presiding Judge'}</td>
                    <td>
                      <span className={`badge border ${getStatusStyle(h.status)}`}>
                        {h.status || 'Scheduled'}
                      </span>
                    </td>
                    <td className="text-slate-400 text-xs max-w-48">
                      <p className="line-clamp-2">{h.remarks || h.notes || '—'}</p>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Modal */}
      <Modal open={modal} onClose={() => setModal(false)} title="Schedule a Hearing">
        <div className="space-y-4">
          <div>
            <label className="form-label">Case *</label>
            <select value={form.caseId} onChange={e => setForm(f => ({ ...f, caseId: e.target.value }))} className="form-select">
              <option value="">Select a case</option>
              {cases.map(c => <option key={c._id} value={c._id}>{c.caseTitle}</option>)}
            </select>
          </div>
          <div>
            <label className="form-label">Hearing Date & Time *</label>
            <input type="datetime-local" value={form.hearingDate} onChange={e => setForm(f => ({ ...f, hearingDate: e.target.value }))} className="form-input" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="form-label">Court Room</label>
              <input type="text" placeholder="e.g., Room 3B" value={form.courtRoom} onChange={e => setForm(f => ({ ...f, courtRoom: e.target.value }))} className="form-input" />
            </div>
            <div>
              <label className="form-label">Judge</label>
              <input type="text" placeholder="Judge name" value={form.judgeName} onChange={e => setForm(f => ({ ...f, judgeName: e.target.value }))} className="form-input" />
            </div>
          </div>
          <div>
            <label className="form-label">Notes</label>
            <textarea rows={3} value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} className="form-textarea" placeholder="Any additional notes..." />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button onClick={() => setModal(false)} className="btn-ghost">Cancel</button>
            <button
              disabled={isPending || !form.caseId || !form.hearingDate}
              onClick={() => mutate(form)}
              className="btn-primary"
            >
              {isPending ? <><Spinner size="sm" /> Scheduling...</> : <><Calendar className="w-4 h-4" /> Schedule</>}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
