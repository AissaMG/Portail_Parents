'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { isAuthenticated } from '@/lib/auth'

export default function Home() {
  const router = useRouter()

  useEffect(() => {
    // Redirect based on authentication status
    if (isAuthenticated()) {
      const auth = localStorage.getItem('auth')
      if (auth) {
        const user = JSON.parse(auth)
        if (user.role === 'admin') {
          router.push('/admin/dashboard')
        } else if (user.role === 'parent') {
          router.push(`/admin/students/${user.matricule}`)
        }
      }
    } else {
      router.push('/login')
    }
  }, [router])

  return (
    <div className="h-screen w-screen fixed inset-0 overflow-hidden bg-gradient-to-br from-blue-400 via-blue-500 to-blue-700">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-white mb-4"></div>
          <p className="text-white text-lg">Redirection...</p>
        </div>
      </div>
    </div>
  )
}
