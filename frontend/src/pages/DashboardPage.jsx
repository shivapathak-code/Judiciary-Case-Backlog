import { useAuth } from '@/context/AuthContext'
import { Navigate } from 'react-router-dom'
import JudgeDashboard from './dashboards/JudgeDashboard'
import AdminDashboard from './dashboards/AdminDashboard'
import ClerkDashboard from './dashboards/ClerkDashboard'
import LawyerDashboard from './dashboards/LawyerDashboard'

export default function DashboardPage() {
  const { user } = useAuth()

  // Route to appropriate dashboard based on role
  if (!user) {
    return <Navigate to="/login" />
  }

  switch (user.role) {
    case 'Judge':
      return <JudgeDashboard />
    case 'Admin':
      return <AdminDashboard />
    case 'Clerk':
      return <ClerkDashboard />
    case 'Lawyer':
      return <LawyerDashboard />
    default:
      return <LawyerDashboard />
  }
}
