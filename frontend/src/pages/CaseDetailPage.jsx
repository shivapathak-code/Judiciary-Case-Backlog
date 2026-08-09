import { useState, useRef } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import {
  ArrowLeft, Pencil, Calendar, FileText, Bot, Sparkles,
  Send, RefreshCw, Trash2, Upload, Download, MessageSquare
} from 'lucide-react'
import toast from 'react-hot-toast'
import { getCase } from '@/api/cases.api'
import { getHearingsByCase, createHearing } from '@/api/hearings.api'
import { getCaseDocuments, uploadDocument, deleteDocument } from '@/api/documents.api'
import {
  generateSummary, getCaseSummary, regenerateSummary,
  predictPriority, getCasePriority, regeneratePriority,
  generateHearingRecommendation, getHearingRecommendation, regenerateHearingRecommendation,
  askAIChat
} from '@/api/ai.api'
import { StatusBadge, PriorityBadge, TypeBadge } from '@/components/ui/Badge'
import Modal from '@/components/ui/Modal'
import { Spinner } from '@/components/ui/LoadingScreen'
import { useAuth } from '@/context/AuthContext'

const AI_TABS = [
  { id: 'summary', label: 'Summary', icon: FileText },
  { id: 'priority', label: 'Priority', icon: Sparkles },
  { id: 'hearing', label: 'Hearing Rec.', icon: Calendar },
  { id: 'chat', label: 'Chat', icon: MessageSquare },
]

export default function CaseDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { user } = useAuth()
  const fileInputRef = useRef()

  const [aiTab, setAiTab] = useState('summary')
  const [chatMessages, setChatMessages] = useState([])
  const [chatInput, setChatInput] = useState('')
  const [hearingModal, setHearingModal] = useState(false)
  const [hearingForm, setHearingForm] = useState({ hearingDate: '', courtRoom: '', judgeName: '', notes: '' })

  const { data: caseData, isLoading } = useQuery({
    queryKey: ['case', id],
    queryFn: () => getCase(id),
  })

  const { data: hearingsData } = useQuery({
    queryKey: ['hearings-case', id],
    queryFn: () => getHearingsByCase(id),
  })

  const { data: docsData, refetch: refetchDocs } = useQuery({
    queryKey: ['docs-case', id],
    queryFn: () => getCaseDocuments(id),
  })

  const { data: summaryData, refetch: refetchSummary } = useQuery({
    queryKey: ['ai-summary', id],
    queryFn: () => getCaseSummary(id),
    retry: false,
    enabled: aiTab === 'summary',
  })

  const { data: priorityData, refetch: refetchPriority } = useQuery({
    queryKey: ['ai-priority', id],
    queryFn: () => getCasePriority(id),
    retry: false,
    enabled: aiTab === 'priority',
  })

  const { data: hearingRecData, refetch: refetchHearingRec } = useQuery({
    queryKey: ['ai-hearing-rec', id],
    queryFn: () => getHearingRecommendation(id),
    retry: false,
    enabled: aiTab === 'hearing',
  })

  // AI mutations
  const { mutate: genSummary, isPending: summaryLoading } = useMutation({
    mutationFn: () => generateSummary(id),
    onSuccess: () => { toast.success('Summary generated!'); refetchSummary() },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to generate summary'),
  })

  const { mutate: regenSummary, isPending: regenSumLoading } = useMutation({
    mutationFn: () => regenerateSummary(id),
    onSuccess: () => { toast.success('Summary regenerated!'); refetchSummary() },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed'),
  })

  const { mutate: genPriority, isPending: priorityLoading } = useMutation({
    mutationFn: () => predictPriority(id),
    onSuccess: () => { toast.success('Priority predicted!'); refetchPriority() },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed'),
  })

  const { mutate: regenPriority, isPending: regenPrioLoading } = useMutation({
    mutationFn: () => regeneratePriority(id),
    onSuccess: () => { toast.success('Priority regenerated!'); refetchPriority() },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed'),
  })

  const { mutate: genHearingRec, isPending: hearingRecLoading } = useMutation({
    mutationFn: () => generateHearingRecommendation(id),
    onSuccess: () => { toast.success('Hearing recommendation generated!'); refetchHearingRec() },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed'),
  })

  const { mutate: regenHearingRec, isPending: regenHearingLoading } = useMutation({
    mutationFn: () => regenerateHearingRecommendation(id),
    onSuccess: () => { toast.success('Regenerated!'); refetchHearingRec() },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed'),
  })

  const { mutate: sendChat, isPending: chatLoading } = useMutation({
    mutationFn: (msg) => askAIChat(id, msg),
    onSuccess: (data, variables) => {
      const answer = data?.data?.answer || data?.answer || 'No response'
      setChatMessages(m => [
        ...m,
        { role: 'user', text: variables },
        { role: 'ai', text: answer },
      ])
      setChatInput('')
    },
    onError: () => toast.error('Chat failed'),
  })

  // Hearing mutation
  const { mutate: scheduleHearing, isPending: hearingPending } = useMutation({
    mutationFn: (data) => createHearing({ ...data, caseId: id }),
    onSuccess: () => {
      toast.success('Hearing scheduled!')
      setHearingModal(false)
      queryClient.invalidateQueries({ queryKey: ['hearings-case', id] })
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Failed to schedule'),
  })

  // Document upload mutation
  const { mutate: uploadDoc, isPending: uploading } = useMutation({
    mutationFn: (file) => {
      const fd = new FormData()
      fd.append('document', file)
      fd.append('caseId', id)
      fd.append('documentName', file.name)
      fd.append('documentType', 'Other')
      return uploadDocument(fd)
    },
    onSuccess: () => { toast.success('Document uploaded!'); refetchDocs() },
    onError: (err) => toast.error(err.response?.data?.message || 'Upload failed'),
  })

  const { mutate: removeDoc } = useMutation({
    mutationFn: deleteDocument,
    onSuccess: () => { toast.success('Document deleted'); refetchDocs() },
    onError: () => toast.error('Delete failed'),
  })

  if (isLoading) return (
    <div className="flex items-center justify-center h-64"><Spinner size="lg" /></div>
  )

  const c = caseData?.data
  if (!c) return <div className="page-container"><p className="text-slate-500">Case not found.</p></div>

  const hearings = hearingsData?.data || []
  const docs = docsData?.data || []
  const aiSummary = summaryData?.data?.data || summaryData?.data
  const aiPriority = priorityData?.data?.data || priorityData?.data
  const aiHearingRec = hearingRecData?.data?.data || hearingRecData?.data
  const isAdmin = user?.role === 'Admin'
  const canEdit = ['Admin', 'Judge', 'Lawyer'].includes(user?.role)

  return (
    <div className="page-container">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button onClick={() => navigate('/cases')} className="btn-ghost">
          <ArrowLeft className="w-4 h-4" /> Back to Cases
        </button>
        {canEdit && (
          <Link to={`/cases/${id}/edit`} className="btn-primary">
            <Pencil className="w-4 h-4" /> Edit Case
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="xl:col-span-2 space-y-6">
          {/* Case Info */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-xl font-bold font-display text-slate-800">{c.caseTitle}</h1>
                <p className="text-slate-400 text-sm mt-0.5 font-mono">{c.caseNumber || 'No case number'}</p>
              </div>
              <div className="flex gap-2 flex-wrap justify-end">
                <StatusBadge status={c.status} />
                <PriorityBadge priority={c.priority} />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-4">
              {[
                { label: 'Case Type', value: <TypeBadge type={c.caseType} /> },
                { label: 'Court', value: c.courtName },
                { label: 'Plaintiff', value: c.plaintiff },
                { label: 'Defendant', value: c.defendant },
                { label: 'Filed Date', value: new Date(c.filedDate || c.createdAt).toLocaleDateString() },
                { label: 'Next Hearing', value: c.nextHearingDate ? new Date(c.nextHearingDate).toLocaleDateString() : 'Not set' },
              ].map(({ label, value }) => (
                <div key={label} className="bg-slate-50 rounded-xl p-3">
                  <span className="text-xs text-slate-400 font-semibold uppercase tracking-wide">{label}</span>
                  <div className="mt-1 text-sm text-slate-700 font-medium">{value}</div>
                </div>
              ))}
            </div>

            <div className="bg-slate-50 rounded-xl p-4">
              <p className="text-xs text-slate-400 font-semibold uppercase tracking-wide mb-2">Description</p>
              <p className="text-slate-700 text-sm leading-relaxed">{c.description}</p>
            </div>
          </motion.div>

          {/* Hearings */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-800 font-display">Hearings</h3>
              <button onClick={() => setHearingModal(true)} className="btn-primary text-xs px-3 py-1.5">
                <Calendar className="w-3.5 h-3.5" /> Schedule
              </button>
            </div>
            {hearings.length === 0 ? (
              <div className="text-center py-6 text-slate-400">
                <Calendar className="w-8 h-8 mx-auto mb-2 opacity-40" />
                <p className="text-sm">No hearings scheduled yet</p>
              </div>
            ) : (
              <div className="space-y-3">
                {hearings.map((h, i) => (
                  <div key={i} className="flex items-start gap-4 p-3 bg-slate-50 rounded-xl">
                    <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-4 h-4 text-purple-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-slate-800 text-sm">
                        {new Date(h.hearingDate).toLocaleString()}
                      </div>
                      {(h.courtroom || h.courtRoom) && <div className="text-xs text-slate-500 mt-0.5">📍 {h.courtroom || h.courtRoom}</div>}
                      {(h.judgeId?.fullName || h.judgeName) && <div className="text-xs text-slate-500">👨‍⚖️ {h.judgeId?.fullName || h.judgeName}</div>}
                      {(h.remarks || h.notes) && <p className="text-xs text-slate-400 mt-1 line-clamp-2">{h.remarks || h.notes}</p>}
                    </div>
                    <span className={`badge text-xs ${
                      h.status === 'Completed' ? 'bg-emerald-50 text-emerald-700' :
                      h.status === 'Postponed' ? 'bg-red-50 text-red-700' :
                      'bg-amber-50 text-amber-700'
                    }`}>{h.status || 'Scheduled'}</span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Documents */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-800 font-display">Documents</h3>
              <button onClick={() => fileInputRef.current?.click()} disabled={uploading} className="btn-primary text-xs px-3 py-1.5">
                {uploading ? <Spinner size="sm" /> : <Upload className="w-3.5 h-3.5" />}
                Upload
              </button>
              <input type="file" ref={fileInputRef} className="hidden" accept=".pdf,.doc,.docx,.jpg,.png"
                onChange={e => e.target.files?.[0] && uploadDoc(e.target.files[0])} />
            </div>
            {docs.length === 0 ? (
              <div className="text-center py-6 text-slate-400">
                <FileText className="w-8 h-8 mx-auto mb-2 opacity-40" />
                <p className="text-sm">No documents uploaded yet</p>
              </div>
            ) : (
              <div className="space-y-2">
                {docs.map((doc, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl group">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <FileText className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-slate-700 truncate">{doc.documentName || doc.fileName || doc.name || 'Document'}</div>
                      <div className="text-xs text-slate-400">
                        {new Date(doc.uploadedAt || doc.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      {doc.fileUrl && (
                        <a href={doc.fileUrl} target="_blank" rel="noreferrer" className="p-1.5 rounded-lg hover:bg-blue-50 text-slate-400 hover:text-blue-600 transition-colors">
                          <Download className="w-4 h-4" />
                        </a>
                      )}
                      {isAdmin && (
                        <button onClick={() => removeDoc(doc._id)} className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-600 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>

        {/* AI Sidebar */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
            <div className="card p-0 overflow-hidden sticky top-6">
              {/* AI Header */}
              <div className="bg-gradient-to-r from-violet-600 to-purple-700 p-5">
                <div className="flex items-center gap-2">
                  <Bot className="w-5 h-5 text-white" />
                  <h3 className="font-bold text-white font-display">AI Assistant</h3>
                  <span className="ml-auto px-2 py-0.5 bg-white/20 text-white text-xs rounded-full font-semibold">Gemini</span>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex border-b border-slate-100 px-1 pt-1">
                {AI_TABS.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    onClick={() => setAiTab(id)}
                    className={`flex items-center gap-1.5 px-3 py-2.5 text-xs font-semibold flex-1 justify-center transition-colors rounded-t-lg ${
                      aiTab === id
                        ? 'text-violet-600 border-b-2 border-violet-500 bg-violet-50'
                        : 'text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {label}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="p-5 min-h-[300px]">
                {/* Summary Tab */}
                {aiTab === 'summary' && (
                  <div className="space-y-3">
                    {aiSummary?.summary ? (
                      <>
                        <div className="bg-violet-50 border border-violet-100 rounded-xl p-4">
                          <p className="text-sm text-slate-700 leading-relaxed">{aiSummary.summary}</p>
                        </div>
                        <button onClick={() => regenSummary()} disabled={regenSumLoading} className="btn-ai w-full justify-center">
                          {regenSumLoading ? <><Spinner size="sm" /> Regenerating...</> : <><RefreshCw className="w-4 h-4" /> Regenerate</>}
                        </button>
                      </>
                    ) : (
                      <>
                        <div className="text-center py-4 text-slate-400">
                          <Bot className="w-8 h-8 mx-auto mb-2 opacity-40" />
                          <p className="text-sm">Generate an AI summary for this case</p>
                        </div>
                        <button onClick={() => genSummary()} disabled={summaryLoading} className="btn-ai w-full justify-center">
                          {summaryLoading ? <><Spinner size="sm" /> Generating...</> : <><Sparkles className="w-4 h-4" /> Generate Summary</>}
                        </button>
                      </>
                    )}
                  </div>
                )}

                {/* Priority Tab */}
                {aiTab === 'priority' && (
                  <div className="space-y-3">
                    {aiPriority?.priority ? (
                      <>
                        <div className="bg-orange-50 border border-orange-100 rounded-xl p-4">
                          <p className="text-xs text-slate-500 mb-1">Predicted Priority</p>
                          <p className="text-xl font-bold text-orange-600">{aiPriority.priority}</p>
                          {aiPriority.reason && <p className="text-sm text-slate-600 mt-2">{aiPriority.reason}</p>}
                        </div>
                        <button onClick={() => regenPriority()} disabled={regenPrioLoading} className="btn-ai w-full justify-center">
                          {regenPrioLoading ? <><Spinner size="sm" /> Regenerating...</> : <><RefreshCw className="w-4 h-4" /> Regenerate</>}
                        </button>
                      </>
                    ) : (
                      <>
                        <div className="text-center py-4 text-slate-400">
                          <Sparkles className="w-8 h-8 mx-auto mb-2 opacity-40" />
                          <p className="text-sm">Predict the priority using AI</p>
                        </div>
                        <button onClick={() => genPriority()} disabled={priorityLoading} className="btn-ai w-full justify-center">
                          {priorityLoading ? <><Spinner size="sm" /> Predicting...</> : <><Sparkles className="w-4 h-4" /> Predict Priority</>}
                        </button>
                      </>
                    )}
                  </div>
                )}

                {/* Hearing Rec Tab */}
                {aiTab === 'hearing' && (
                  <div className="space-y-3">
                    {aiHearingRec?.recommendedDate ? (
                      <>
                        <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 space-y-3 text-sm text-slate-700">
                          <div>
                            <p className="text-xs text-slate-400">Recommended Date</p>
                            <p className="font-semibold">{new Date(aiHearingRec.recommendedDate).toLocaleDateString()}</p>
                          </div>
                          <div>
                            <p className="text-xs text-slate-400">Time</p>
                            <p className="font-semibold">{aiHearingRec.recommendedTime}</p>
                          </div>
                          <div>
                            <p className="text-xs text-slate-400">Courtroom</p>
                            <p className="font-semibold">{aiHearingRec.recommendedCourtroom}</p>
                          </div>
                          <div>
                            <p className="text-xs text-slate-400">Priority</p>
                            <p className="font-semibold">{aiHearingRec.recommendedPriority}</p>
                          </div>
                          <div>
                            <p className="text-xs text-slate-400">Duration</p>
                            <p className="font-semibold">{aiHearingRec.estimatedDuration}</p>
                          </div>
                          {aiHearingRec.reason && (
                            <div>
                              <p className="text-xs text-slate-400">Reason</p>
                              <p>{aiHearingRec.reason}</p>
                            </div>
                          )}
                        </div>
                        <button onClick={() => regenHearingRec()} disabled={regenHearingLoading} className="btn-ai w-full justify-center">
                          {regenHearingLoading ? <><Spinner size="sm" /> Regenerating...</> : <><RefreshCw className="w-4 h-4" /> Regenerate</>}
                        </button>
                      </>
                    ) : (
                      <>
                        <div className="text-center py-4 text-slate-400">
                          <Calendar className="w-8 h-8 mx-auto mb-2 opacity-40" />
                          <p className="text-sm">Get AI hearing schedule recommendation</p>
                        </div>
                        <button onClick={() => genHearingRec()} disabled={hearingRecLoading} className="btn-ai w-full justify-center">
                          {hearingRecLoading ? <><Spinner size="sm" /> Generating...</> : <><Sparkles className="w-4 h-4" /> Get Recommendation</>}
                        </button>
                      </>
                    )}
                  </div>
                )}

                {/* Chat Tab */}
                {aiTab === 'chat' && (
                  <div className="flex flex-col h-64">
                    <div className="flex-1 overflow-y-auto space-y-3 mb-3 pr-1">
                      {chatMessages.length === 0 && (
                        <div className="text-center text-slate-400 py-6">
                          <MessageSquare className="w-8 h-8 mx-auto mb-2 opacity-40" />
                          <p className="text-xs">Ask anything about this case...</p>
                        </div>
                      )}
                      {chatMessages.map((msg, i) => (
                        <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                          <div className={`max-w-[85%] px-3 py-2 rounded-xl text-xs leading-relaxed ${
                            msg.role === 'user'
                              ? 'bg-violet-600 text-white rounded-br-sm'
                              : 'bg-slate-100 text-slate-700 rounded-bl-sm'
                          }`}>
                            {msg.text}
                          </div>
                        </div>
                      ))}
                      {chatLoading && (
                        <div className="flex justify-start">
                          <div className="bg-slate-100 rounded-xl px-3 py-2">
                            <div className="flex gap-1">
                              <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" />
                              <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                              <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <input
                        value={chatInput}
                        onChange={e => setChatInput(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && chatInput.trim() && sendChat(chatInput.trim())}
                        placeholder="Ask about this case..."
                        className="flex-1 px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-400/50 focus:border-violet-400"
                      />
                      <button
                        onClick={() => chatInput.trim() && sendChat(chatInput.trim())}
                        disabled={chatLoading || !chatInput.trim()}
                        className="p-2 bg-violet-600 hover:bg-violet-700 text-white rounded-xl transition-colors disabled:opacity-50"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
      </div>

      {/* Schedule Hearing Modal */}
      <Modal open={hearingModal} onClose={() => setHearingModal(false)} title="Schedule Hearing">
        <div className="space-y-4">
          <div>
            <label className="form-label">Hearing Date & Time *</label>
            <input type="datetime-local" value={hearingForm.hearingDate}
              onChange={e => setHearingForm(f => ({ ...f, hearingDate: e.target.value }))}
              className="form-input" />
          </div>
          <div>
            <label className="form-label">Court Room</label>
            <input type="text" placeholder="e.g., Court Room 3B" value={hearingForm.courtRoom}
              onChange={e => setHearingForm(f => ({ ...f, courtRoom: e.target.value }))}
              className="form-input" />
          </div>
          <div>
            <label className="form-label">Judge Name</label>
            <input type="text" placeholder="Presiding judge" value={hearingForm.judgeName}
              onChange={e => setHearingForm(f => ({ ...f, judgeName: e.target.value }))}
              className="form-input" />
          </div>
          <div>
            <label className="form-label">Notes</label>
            <textarea rows={3} placeholder="Additional notes..." value={hearingForm.notes}
              onChange={e => setHearingForm(f => ({ ...f, notes: e.target.value }))}
              className="form-textarea" />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button onClick={() => setHearingModal(false)} className="btn-ghost">Cancel</button>
            <button
              onClick={() => scheduleHearing({ ...hearingForm, caseId: id })}
              disabled={hearingPending || !hearingForm.hearingDate}
              className="btn-primary"
            >
              {hearingPending ? <><Spinner size="sm" /> Scheduling...</> : <><Calendar className="w-4 h-4" /> Schedule</>}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
