import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { demoAccounts, DemoAccount, findAccountByEmail } from '../lib/demoAccounts'
import type { RoleKey } from './RoleContext'

export type AuthUser = DemoAccount & { loggedAt: string }

type AuthCtx = {
  user: AuthUser | null
  isAuthenticated: boolean
  login: (email: string, password: string) => { ok: boolean; error?: string; user?: AuthUser }
  loginAs: (accountId: string) => AuthUser | null
  logout: () => void
  allowedModules: string[]
  allowedDashboardPaths: string[]
}

const STORAGE_KEY = 'mibo-auth-v1'
const ctx = createContext<AuthCtx | null>(null)

function load(): AuthUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const u = JSON.parse(raw) as AuthUser
    // validate still exists
    const stillValid = demoAccounts.some(a => a.email === u.email)
    if (!stillValid) return null
    return u
  } catch { return null }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => load())

  useEffect(() => {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
    else localStorage.removeItem(STORAGE_KEY)
  }, [user])

  // keep RoleContext in sync via localStorage + event
  useEffect(() => {
    if (user) {
      localStorage.setItem('mibo-role', user.role)
      localStorage.setItem('mibo-branch', user.branch)
      window.dispatchEvent(new CustomEvent('mibo:auth', { detail: user }))
    }
  }, [user])

  const login = (email: string, password: string) => {
    const acc = findAccountByEmail(email)
    if (!acc) return { ok: false, error: 'No workspace account with that email. Pick a dashboard card below.' }
    if (password !== acc.password && password !== 'demo123') return { ok: false, error: 'Wrong password. Hint: demo123 for all demo accounts.' }
    const u: AuthUser = { ...acc, loggedAt: new Date().toISOString() }
    setUser(u)
    return { ok: true, user: u }
  }

  const loginAs = (accountId: string) => {
    const acc = demoAccounts.find(a => a.id === accountId)
    if (!acc) return null
    const u: AuthUser = { ...acc, loggedAt: new Date().toISOString() }
    setUser(u)
    return u
  }

  const logout = () => setUser(null)

  const value = useMemo<AuthCtx>(() => ({
    user,
    isAuthenticated: !!user,
    login,
    loginAs,
    logout,
    allowedModules: user ? user.modules : [],
    allowedDashboardPaths: user
      ? (user.role === 'Owner' ? demoAccounts.filter(a=> a.role==='Owner').map(a=> a.dashboardPath).concat(demoAccounts.filter(a=> a.dashboardLabel.includes('Manager')).map(a=> a.dashboardPath)).concat([user.dashboardPath]) : [user.dashboardPath])
      : [],
  }), [user])

  return <ctx.Provider value={value}>{children}</ctx.Provider>
}

export function useAuth() {
  const v = useContext(ctx)
  if (!v) throw new Error('useAuth outside AuthProvider')
  return v
}

// helper for route guards
export function canViewDashboard(user: AuthUser | null, path: string): boolean {
  if (!user) return false
  if (user.role === 'Owner') return true // Owner sees all
  if (user.role === 'Super Admin') return path.includes('/platform') || path === '/app/dashboards'
  // strict: only own dashboard + hub allowed; prevent mixing modules
  return user.dashboardPath === path || path === '/app/dashboards'
}
