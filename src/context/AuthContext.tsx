import { createContext, useContext, useState, ReactNode } from 'react'

interface Admin { id: number; email: string; name: string }
interface AuthCtx {
  token: string | null
  admin: Admin | null
  login: (token: string, admin: Admin) => void
  logout: () => void
}

const AuthContext = createContext<AuthCtx>({} as AuthCtx)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('rg_admin_token'))
  const [admin, setAdmin] = useState<Admin | null>(() => {
    const a = localStorage.getItem('rg_admin')
    return a ? JSON.parse(a) : null
  })

  const login = (t: string, a: Admin) => {
    setToken(t); setAdmin(a)
    localStorage.setItem('rg_admin_token', t)
    localStorage.setItem('rg_admin', JSON.stringify(a))
  }
  const logout = () => {
    setToken(null); setAdmin(null)
    localStorage.removeItem('rg_admin_token')
    localStorage.removeItem('rg_admin')
  }

  return <AuthContext.Provider value={{ token, admin, login, logout }}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
