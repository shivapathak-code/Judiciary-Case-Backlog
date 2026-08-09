import { NavLink, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Scale, LayoutDashboard, FolderOpen, PlusCircle,
  Calendar, FileText, Bot, LogOut
} from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import toast from 'react-hot-toast'

const navItems = [
  { section: 'Main', links: [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard', end: true },
  ]},
  { section: 'Cases', links: [
    { to: '/cases', icon: FolderOpen, label: 'All Cases' },
    { to: '/cases/new', icon: PlusCircle, label: 'New Case' },
  ]},
  { section: 'Schedule', links: [
    { to: '/hearings', icon: Calendar, label: 'Hearings' },
  ]},
  { section: 'Documents', links: [
    { to: '/documents', icon: FileText, label: 'Documents' },
  ]},
  { section: 'Intelligence', links: [
    { to: '/ai', icon: Bot, label: 'AI Assistant', badge: 'AI' },
  ]},
]

export default function Sidebar({ open, onClose }) {
  const { user, logoutUser } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logoutUser()
    toast.success('Logged out successfully')
    navigate('/login')
  }

  const getInitials = (name = '') =>
    name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)

  return (
    <>
      {/* Mobile Backdrop */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs z-40 lg:hidden"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      <motion.aside
        initial={false}
        animate={{
          width: open ? 260 : 0,
          x: open ? 0 : -260,
        }}
        transition={{ duration: 0.25, ease: 'easeInOut' }}
        className="fixed lg:static inset-y-0 left-0 z-50 flex-shrink-0 overflow-hidden"
      >
        <div className="w-[260px] h-full bg-[#0f172a] flex flex-col border-r border-white/5 shadow-2xl lg:shadow-none">
          {/* Logo */}
          <div className="flex items-center gap-3 px-5 py-5 border-b border-white/5">
            <div className="w-9 h-9 bg-amber-500/20 border border-amber-500/40 rounded-xl flex items-center justify-center flex-shrink-0">
              <Scale className="w-5 h-5 text-amber-400" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-white font-bold font-display text-base leading-none">JusticeTrack</div>
              <div className="text-slate-500 text-xs mt-0.5">Case Management</div>
            </div>
          </div>

          {/* Nav */}
          <nav className="flex-1 py-4 px-3 space-y-0.5 overflow-y-auto">
            {navItems.map((section) => (
              <div key={section.section} className="mb-4">
                <p className="text-slate-600 text-[10px] font-bold uppercase tracking-widest px-3 mb-1.5">
                  {section.section}
                </p>
                {section.links.map(({ to, icon: Icon, label, badge, end }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={end}
                    onClick={() => {
                      if (window.innerWidth < 1024) onClose()
                    }}
                    className={({ isActive }) =>
                      `sidebar-link ${isActive ? 'active' : ''}`
                    }
                  >
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    <span className="flex-1">{label}</span>
                    {badge && (
                      <span className="px-1.5 py-0.5 bg-violet-500/20 border border-violet-500/30 text-violet-400 text-[10px] font-bold rounded-md">
                        {badge}
                      </span>
                    )}
                  </NavLink>
                ))}
              </div>
            ))}
          </nav>

          {/* User Card + Logout */}
          <div className="px-3 pb-4 border-t border-white/5 pt-3 space-y-2">
            <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/5">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                {getInitials(user?.fullName)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-white text-sm font-semibold truncate">{user?.fullName || 'User'}</div>
                <div className="text-slate-500 text-xs capitalize">{user?.role || 'Member'}</div>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="sidebar-link w-full text-red-400 hover:text-red-300 hover:bg-red-500/10"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </motion.aside>
    </>
  )
}
