// Authentication utilities for role-based access control

export type UserRole = 'admin' | 'parent' | null

export interface AuthUser {
  role: UserRole
  matricule?: string // For parent role - which student they can view
}

// Check if user is authenticated
export function isAuthenticated(): boolean {
  if (typeof window === 'undefined') return false
  return localStorage.getItem('auth') !== null
}

// Get current auth user
export function getAuthUser(): AuthUser | null {
  if (typeof window === 'undefined') return null
  const auth = localStorage.getItem('auth')
  if (!auth) return null
  try {
    return JSON.parse(auth)
  } catch {
    return null
  }
}

// Check if current user is admin
export function isAdmin(): boolean {
  const user = getAuthUser()
  return user?.role === 'admin'
}

// Check if current user is parent
export function isParent(): boolean {
  const user = getAuthUser()
  return user?.role === 'parent'
}

// Login as admin
export function loginAsAdmin(): void {
  if (typeof window === 'undefined') return
  const auth: AuthUser = { role: 'admin' }
  localStorage.setItem('auth', JSON.stringify(auth))
}

// Login as parent with student matricule
export function loginAsParent(matricule: string): void {
  if (typeof window === 'undefined') return
  const auth: AuthUser = { role: 'parent', matricule }
  localStorage.setItem('auth', JSON.stringify(auth))
}

// Logout
export function logout(): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem('auth')
}
