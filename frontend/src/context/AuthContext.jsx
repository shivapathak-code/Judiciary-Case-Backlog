import { createContext, useContext, useState, useEffect } from 'react'
import { getProfile } from '@/api/auth.api'

const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const init = async () => {
      const token = localStorage.getItem('jt_token')
      const cachedUser = localStorage.getItem('jt_user')
      if (cachedUser) {
        try {
          setUser(JSON.parse(cachedUser))
        } catch {
          // ignore parse error
        }
      }
      if (!token || token === 'undefined' || token === 'null') {
        localStorage.removeItem('jt_token')
        localStorage.removeItem('jt_user')
        setUser(null)
        setLoading(false)
        return
      }
      try {
        const res = await getProfile()
        const userData = res.data?.data || res.data
        if (userData && (userData.id || userData._id || userData.email)) {
          setUser(userData)
          localStorage.setItem('jt_user', JSON.stringify(userData))
        }
      } catch {
        localStorage.removeItem('jt_token')
        localStorage.removeItem('jt_user')
        setUser(null)
      } finally {
        setLoading(false)
      }
    }
    init()
  }, [])

  const loginUser = (token, userData) => {
    localStorage.setItem('jt_token', token)
    localStorage.setItem('jt_user', JSON.stringify(userData))
    setUser(userData)
  }

  const logoutUser = () => {
    localStorage.removeItem('jt_token')
    localStorage.removeItem('jt_user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      isAuthenticated: !!user,
      loginUser,
      logoutUser,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
