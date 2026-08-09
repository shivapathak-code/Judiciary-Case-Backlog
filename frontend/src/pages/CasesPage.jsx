import { useState, useEffect } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Plus, Search, Filter, Trash2, Pencil, Eye, ChevronLeft, ChevronRight } from 'lucide-react'
import toast from 'react-hot-toast'
import { getCases, deleteCase } from '@/api/cases.api'
import { StatusBadge, PriorityBadge, TypeBadge } from '@/components/ui/Badge'
import { TableSkeleton } from '@/components/ui/LoadingScreen'
import { useAuth } from '@/context/AuthContext'
import Modal from '@/components/ui/Modal'

const STATUSES = ['Pending','Under Review','Hearing Scheduled','In Progress','Resolved','Closed']
const TYPES = ['Civil','Criminal','Family','Property','Cyber Crime','Consumer','Tax','Corporate']
const PRIORITIES = ['Low','Medium','High','Critical']

export default function CasesPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [searchParams, setSearchParams] = useSearchParams()

  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    status: '',
    caseType: '',
    priority: '',
    page: 1,
  })
  const [deleteModal, setDeleteModal] = useState(null)

  const { data, isLoading } = useQuery({
    queryKey: ['cases', filters],
    queryFn: () => getCases(filters),
  })

  const { mutate: doDelete, isPending: deleting } = useMutation({
    mutationFn: deleteCase,
    onSuccess: () => {
      toast.success('Case deleted successfully')
      setDeleteModal(null)
      queryClient.invalidateQueries({ queryKey: ['cases'] })
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Delete failed'),
  })

  const cases = data?.data?.cases || data?.data || []
  const total = data?.data?.total || cases.length
  const totalPages = Math.ceil(total / 10) || 1

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">📁 All Cases</h1>
            <p className="text-slate-400 text-sm mt-0.5">{total} total cases in the system</p>
          </div>
          <Link to="/cases/new" className="inline-flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-semibold rounded-xl transition-all">
            <Plus className="w-4 h-4" /> New Case
          </Link>
        </motion.div>

        {/* Filters */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl border border-slate-700 p-4">
          <div className="flex flex-wrap gap-3 items-end">
            <div className="flex-1 min-w-48">
              <label className="form-label text-xs">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Title, plaintiff, defendant..."
                  value={filters.search}
                  onChange={e => setFilters(f => ({ ...f, search: e.target.value, page: 1 }))}
                  className="form-input pl-9"
                />
              </div>
            </div>
            <div className="min-w-36">
              <label className="form-label text-xs">Status</label>
              <select value={filters.status} onChange={e => setFilters(f => ({ ...f, status: e.target.value, page: 1 }))} className="form-input">
                <option value="">All Status</option>
                {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="min-w-36">
              <label className="form-label text-xs">Type</label>
              <select value={filters.caseType} onChange={e => setFilters(f => ({ ...f, caseType: e.target.value, page: 1 }))} className="form-input">
                <option value="">All Types</option>
                {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div className="min-w-32">
              <label className="form-label text-xs">Priority</label>
              <select value={filters.priority} onChange={e => setFilters(f => ({ ...f, priority: e.target.value, page: 1 }))} className="form-input">
                <option value="">All</option>
                {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <button onClick={() => setFilters({ search: '', status: '', caseType: '', priority: '', page: 1 })} className="px-4 py-2.5 bg-slate-700 hover:bg-slate-600 text-slate-300 font-medium rounded-lg transition-all">
              Reset
            </button>
          </div>
        </motion.div>

        {/* Table */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl border border-slate-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="data-table w-full">
              <thead>
                <tr>
                  <th>Case No.</th>
                  <th>Title</th>
                  <th>Type</th>
                  <th>Plaintiff</th>
                  <th>Defendant</th>
                  <th>Status</th>
                  <th>Priority</th>
                  <th>Filed</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <TableSkeleton rows={8} cols={9} />
                ) : cases.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="text-center py-16">
                      <div className="flex flex-col items-center gap-3 text-slate-400">
                        <div className="text-5xl">📁</div>
                        <p className="font-medium">No cases found</p>
                        <Link to="/cases/new" className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all text-sm">Create your first case</Link>
                      </div>
                    </td>
                  </tr>
                ) : (
                  cases.map((c) => (
                    <tr key={c._id}>
                      <td><span className="font-mono text-xs text-slate-400">{c.caseNumber || '—'}</span></td>
                      <td className="max-w-48">
                        <Link to={`/cases/${c._id}`} className="font-medium text-blue-400 hover:text-blue-300 transition-colors line-clamp-1">
                          {c.caseTitle}
                        </Link>
                      </td>
                      <td><TypeBadge type={c.caseType} /></td>
                      <td className="text-slate-400 text-sm">{c.plaintiff}</td>
                      <td className="text-slate-400 text-sm">{c.defendant}</td>
                      <td><StatusBadge status={c.status} /></td>
                      <td><PriorityBadge priority={c.priority} /></td>
                      <td className="text-slate-400 text-xs whitespace-nowrap">
                        {new Date(c.filedDate || c.createdAt).toLocaleDateString()}
                      </td>
                      <td>
                        <div className="flex items-center gap-1">
                          <Link to={`/cases/${c._id}`} className="p-1.5 rounded-lg hover:bg-blue-900/50 text-slate-400 hover:text-blue-400 transition-colors" title="View">
                            <Eye className="w-4 h-4" />
                          </Link>
                          <Link to={`/cases/${c._id}/edit`} className="p-1.5 rounded-lg hover:bg-amber-900/50 text-slate-400 hover:text-amber-400 transition-colors" title="Edit">
                            <Pencil className="w-4 h-4" />
                          </Link>
                          {user?.role === 'Admin' && (
                            <button onClick={() => setDeleteModal(c)} className="p-1.5 rounded-lg hover:bg-red-900/50 text-slate-400 hover:text-red-400 transition-colors" title="Delete">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-4 py-3 border-t border-slate-700">
              <span className="text-sm text-slate-400">Page {filters.page} of {totalPages}</span>
              <div className="flex items-center gap-2">
                <button disabled={filters.page <= 1} onClick={() => setFilters(f => ({ ...f, page: f.page - 1 }))} className="p-2 hover:bg-slate-700 disabled:opacity-40 rounded-lg transition-colors">
                  <ChevronLeft className="w-4 h-4 text-slate-400" />
                </button>
                <button disabled={filters.page >= totalPages} onClick={() => setFilters(f => ({ ...f, page: f.page + 1 }))} className="p-2 hover:bg-slate-700 disabled:opacity-40 rounded-lg transition-colors">
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>
              </div>
            </div>
          )}
        </motion.div>

        {/* Delete Confirm Modal */}
        <Modal open={!!deleteModal} onClose={() => setDeleteModal(null)} title="Delete Case">
          <p className="text-slate-300 mb-4">
            Are you sure you want to delete <strong>{deleteModal?.caseTitle}</strong>? This action cannot be undone.
          </p>
          <div className="flex justify-end gap-3">
            <button onClick={() => setDeleteModal(null)} className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-300 font-medium rounded-lg transition-all">Cancel</button>
            <button
              onClick={() => doDelete(deleteModal?._id)}
              disabled={deleting}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-all disabled:opacity-50"
            >
              {deleting ? 'Deleting...' : 'Delete Case'}
            </button>
          </div>
        </Modal>
      </div>
    </div>
  )
}
