const statusStyles = {
  'Pending': 'bg-yellow-50 text-yellow-700 border border-yellow-200',
  'Under Review': 'bg-blue-50 text-blue-700 border border-blue-200',
  'Hearing Scheduled': 'bg-purple-50 text-purple-700 border border-purple-200',
  'In Progress': 'bg-orange-50 text-orange-700 border border-orange-200',
  'Resolved': 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  'Closed': 'bg-slate-100 text-slate-600 border border-slate-200',
}

const priorityStyles = {
  'Low': 'bg-slate-100 text-slate-600 border border-slate-200',
  'Medium': 'bg-blue-50 text-blue-700 border border-blue-200',
  'High': 'bg-orange-50 text-orange-700 border border-orange-200',
  'Critical': 'bg-red-50 text-red-700 border border-red-200',
}

const typeStyles = {
  'Civil': 'bg-sky-50 text-sky-700 border border-sky-200',
  'Criminal': 'bg-red-50 text-red-700 border border-red-200',
  'Family': 'bg-pink-50 text-pink-700 border border-pink-200',
  'Property': 'bg-amber-50 text-amber-700 border border-amber-200',
  'Cyber Crime': 'bg-violet-50 text-violet-700 border border-violet-200',
  'Consumer': 'bg-teal-50 text-teal-700 border border-teal-200',
  'Tax': 'bg-lime-50 text-lime-700 border border-lime-200',
  'Corporate': 'bg-indigo-50 text-indigo-700 border border-indigo-200',
}

const roleStyles = {
  'Admin': 'bg-rose-50 text-rose-700 border border-rose-200',
  'Judge': 'bg-purple-50 text-purple-700 border border-purple-200',
  'Lawyer': 'bg-blue-50 text-blue-700 border border-blue-200',
  'Clerk': 'bg-slate-100 text-slate-600 border border-slate-200',
}

export function StatusBadge({ status }) {
  return (
    <span className={`badge ${statusStyles[status] || 'bg-slate-100 text-slate-600'}`}>
      {status}
    </span>
  )
}

export function PriorityBadge({ priority }) {
  return (
    <span className={`badge ${priorityStyles[priority] || 'bg-slate-100 text-slate-600'}`}>
      {priority}
    </span>
  )
}

export function TypeBadge({ type }) {
  return (
    <span className={`badge ${typeStyles[type] || 'bg-slate-100 text-slate-600'}`}>
      {type}
    </span>
  )
}

export function RoleBadge({ role }) {
  return (
    <span className={`badge ${roleStyles[role] || 'bg-slate-100 text-slate-600'}`}>
      {role}
    </span>
  )
}
