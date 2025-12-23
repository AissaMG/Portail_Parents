'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Header from '@/components/Header'

export default function Home() {
  const [matricule, setMatricule] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!matricule.trim()) {
      setError('Veuillez entrer un numéro de matricule')
      return
    }

    // Redirect to student profile
    router.push(`/student/${matricule}`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-light to-white">
      <Header />
      
      <main className="container-custom py-16">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Consultez les résultats scolaires de votre enfant
            </h1>
            <p className="text-lg text-textGray">
              Accédez aux notes, bulletins et suivez la progression en temps réel
            </p>
          </div>

          <div className="card max-w-lg mx-auto">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="matricule" className="block text-sm font-medium text-gray-700 mb-2">
                  Numéro de matricule
                </label>
                <input
                  type="text"
                  id="matricule"
                  value={matricule}
                  onChange={(e) => setMatricule(e.target.value)}
                  placeholder="Ex: MAT2024001"
                  className="input-field"
                  autoFocus
                />
                {error && (
                  <p className="mt-2 text-sm text-danger">{error}</p>
                )}
              </div>

              <button type="submit" className="btn-primary w-full">
                Consulter
              </button>

              <div className="text-center pt-4">
                <p className="text-sm text-textGray flex items-center justify-center gap-2">
                  <span className="inline-block w-4 h-4">🔒</span>
                  Accès sécurisé – réservé aux parents
                </p>
              </div>
            </form>
          </div>

          {/* Demo Info */}
          <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <p className="text-sm text-blue-800 text-center">
              <strong>Demo:</strong> Utilisez <code className="bg-blue-100 px-2 py-1 rounded">MAT2024001</code> ou <code className="bg-blue-100 px-2 py-1 rounded">MAT2024002</code>
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
