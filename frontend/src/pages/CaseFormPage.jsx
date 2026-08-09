import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useNavigate, useParams } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { ArrowLeft, Save } from 'lucide-react'
import toast from 'react-hot-toast'
import { createCase, getCase, updateCase } from '@/api/cases.api'
import { Spinner } from '@/components/ui/LoadingScreen'

const schema = z.object({
  caseTitle: z.string().min(3, 'Title must be at least 3 characters'),
  caseType: z.enum(['Civil','Criminal','Family','Property','Cyber Crime','Consumer','Tax','Corporate']),
  plaintiff: z.string().min(2, 'Plaintiff name required'),
  defendant: z.string().min(2, 'Defendant name required'),
  courtName: z.string().min(2, 'Court name required'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  priority: z.enum(['Low','Medium','High','Critical']),
  status: z.enum(['Pending','Under Review','Hearing Scheduled','In Progress','Resolved','Closed']),
  nextHearingDate: z.string().optional(),
})

export default function CaseFormPage() {
  const { id } = useParams()
  const isEdit = !!id
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const { data: caseData, isLoading } = useQuery({
    queryKey: ['case', id],
    queryFn: () => getCase(id),
    enabled: isEdit,
  })

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { priority: 'Medium', status: 'Pending', caseType: 'Civil' },
  })

  useEffect(() => {
    if (caseData?.data) {
      const c = caseData.data
      reset({
        ...c,
        nextHearingDate: c.nextHearingDate
          ? new Date(c.nextHearingDate).toISOString().slice(0, 16)
          : '',
      })
    }
  }, [caseData, reset])

  const { mutate, isPending } = useMutation({
    mutationFn: isEdit ? updateCase : createCase,
    onSuccess: () => {
      toast.success(isEdit ? 'Case updated!' : 'Case created!')
      queryClient.invalidateQueries({ queryKey: ['cases'] })
      queryClient.invalidateQueries({ queryKey: ['case', id] })
      navigate('/cases')
    },
    onError: (err) => toast.error(err.response?.data?.message || 'Something went wrong'),
  })

  const onSubmit = (data) => {
    if (isEdit) mutate({ id, ...data })
    else mutate(data)
  }

  if (isEdit && isLoading) return (
    <div className="flex items-center justify-center h-64">
      <Spinner size="lg" />
    </div>
  )

  const inputClass = (field) => `form-input ${errors[field] ? 'error' : ''}`

  return (
    <div className="page-container max-w-4xl">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate(-1)} className="btn-ghost p-2">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold font-display text-slate-800">
              {isEdit ? 'Edit Case' : 'Create New Case'}
            </h1>
            <p className="text-slate-400 text-sm mt-0.5">
              {isEdit ? 'Update case information' : 'Register a new judiciary case'}
            </p>
          </div>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <form onSubmit={handleSubmit(onSubmit)} className="card p-6 space-y-6">
          {/* Row 1 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="md:col-span-2">
              <label className="form-label">Case Title *</label>
              <input {...register('caseTitle')} placeholder="e.g., State vs. John Doe" className={inputClass('caseTitle')} />
              {errors.caseTitle && <p className="text-red-500 text-xs mt-1">{errors.caseTitle.message}</p>}
            </div>

            <div>
              <label className="form-label">Case Type *</label>
              <select {...register('caseType')} className={`form-select ${errors.caseType ? 'border-red-400' : ''}`}>
                {['Civil','Criminal','Family','Property','Cyber Crime','Consumer','Tax','Corporate'].map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="form-label">Priority</label>
              <select {...register('priority')} className="form-select">
                {['Low','Medium','High','Critical'].map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>

            <div>
              <label className="form-label">Plaintiff *</label>
              <input {...register('plaintiff')} placeholder="Plaintiff name" className={inputClass('plaintiff')} />
              {errors.plaintiff && <p className="text-red-500 text-xs mt-1">{errors.plaintiff.message}</p>}
            </div>

            <div>
              <label className="form-label">Defendant *</label>
              <input {...register('defendant')} placeholder="Defendant name" className={inputClass('defendant')} />
              {errors.defendant && <p className="text-red-500 text-xs mt-1">{errors.defendant.message}</p>}
            </div>

            <div>
              <label className="form-label">Court Name *</label>
              <input {...register('courtName')} placeholder="e.g., High Court of Delhi" className={inputClass('courtName')} />
              {errors.courtName && <p className="text-red-500 text-xs mt-1">{errors.courtName.message}</p>}
            </div>

            <div>
              <label className="form-label">Status</label>
              <select {...register('status')} className="form-select">
                {['Pending','Under Review','Hearing Scheduled','In Progress','Resolved','Closed'].map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="form-label">Next Hearing Date</label>
              <input {...register('nextHearingDate')} type="datetime-local" className="form-input" />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="form-label">Description *</label>
            <textarea {...register('description')} rows={5} placeholder="Detailed case description..." className={`form-textarea ${errors.description ? 'border-red-400' : ''}`} />
            {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>}
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-100">
            <button type="button" onClick={() => navigate(-1)} className="btn-ghost">Cancel</button>
            <button type="submit" disabled={isPending} className="btn-primary">
              {isPending ? (
                <><Spinner size="sm" /> {isEdit ? 'Saving...' : 'Creating...'}</>
              ) : (
                <><Save className="w-4 h-4" /> {isEdit ? 'Save Changes' : 'Create Case'}</>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}
