import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Menu, Search, Bell, ChevronDown } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'

const pageTitles = {
  '/': 'Dashboard',
  '/cases': 'All Cases',
  '/cases/new': 'New Case',
  '/hearings': 'Hearings',
  '/documents': 'Documents',
  '/ai': 'AI Assistant',
}

export default function Topbar({ onMenuClick }) {
  const { user } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')

  const title = pageTitles[location.pathname] ||
    (location.pathname.includes('/edit') ? 'Edit Case' : 'Case Detail')

  const getInitials = (name = '') =>
    name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)

  const handleSearch = (e) => {
    e.preventDefault()
    if (search.trim()) {
      navigate(`/cases?search=${encodeURIComponent(search.trim())}`)
    }
  }

  return (
    <header className="h-16 bg-gradient-to-r from-slate-800 to-slate-900 border-b border-slate-700 flex items-center px-4 lg:px-6 gap-4 flex-shrink-0">
      {/* Menu button */}
      <button
        onClick={onMenuClick}
        className="p-2 rounded-xl hover:bg-slate-700 text-slate-400 hover:text-slate-300 transition-colors"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Page title */}
      <div className="hidden sm:block">
        <h2 className="font-semibold text-white font-display">{title}</h2>
      </div>

      <div className="flex-1" />

      {/* Search */}
      <form onSubmit={handleSearch} className="hidden md:flex items-center gap-2 bg-slate-900/50 border border-slate-700 px-3 py-2 rounded-xl w-64">
        <Search className="w-4 h-4 text-slate-500 flex-shrink-0" />
        <input
          type="text"
          placeholder="Search cases..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="bg-transparent text-sm text-slate-200 placeholder:text-slate-400 outline-none flex-1"
        />
      </form>

      {/* Notifications */}
      <button className="relative p-2 rounded-xl hover:bg-slate-700 text-slate-400 transition-colors">
        <Bell className="w-5 h-5" />
        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-500 rounded-full" />
      </button>

      {/* User */}
      <div className="flex items-center gap-2 cursor-pointer pl-2 border-l border-slate-700">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center text-white text-xs font-bold">
          {getInitials(user?.fullName)}
        </div>
        <div className="hidden sm:block">
          <div className="text-sm font-semibold text-slate-200 leading-none">{user?.fullName?.split(' ')[0]}</div>
          <div className="text-xs text-slate-400 capitalize mt-0.5">{user?.role}</div>
        </div>
        <ChevronDown className="w-4 h-4 text-slate-400 hidden sm:block" />
      </div>
    </header>
  )
}
