'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Home() {
  const [mode, setMode] = useState<'choose' | 'parent' | 'admin'>('choose')
  const [matricule, setMatricule] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()

  const handleParentSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!matricule.trim()) {
      setError('Veuillez entrer un numéro de matricule')
      return
    }

    router.push(`/student/${matricule}`)
  }

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (password === 'admin2024') {
      sessionStorage.setItem('adminAuth', 'true')
      router.push('/admin/dashboard')
    } else {
      setError('Mot de passe incorrect')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🎓</div>
          <h1 className="text-4xl font-bold text-white mb-2">
            Portail Scolaire
          </h1>
          <p className="text-blue-100">
            Gestion et consultation des résultats
          </p>
        </div>

        {/* Main Card */}
        <div className="card">
          {mode === 'choose' && (
            <>
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Bienvenue
                </h2>
                <p className="text-textGray">
                  Choisissez votre mode de connexion
                </p>
              </div>

              <div className="space-y-4">
                {/* Parent Button */}
                <button
                  onClick={() => setMode('parent')}
                  className="w-full p-6 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl group"
                >
                  <div className="flex items-center gap-4">
                    <div className="text-4xl">👨‍👩‍👧‍👦</div>
                    <div className="text-left">
                      <h3 className="text-xl font-bold mb-1">Espace Parent</h3>
                      <p className="text-sm text-blue-100">
                        Consulter les résultats de mon enfant
                      </p>
                    </div>
                    <div className="ml-auto text-2xl group-hover:translate-x-1 transition-transform">
                      →
                    </div>
                  </div>
                </button>

                {/* Admin Button */}
                <button
                  onClick={() => setMode('admin')}
                  className="w-full p-6 bg-gradient-to-r from-gray-700 to-gray-800 text-white rounded-xl hover:from-gray-800 hover:to-gray-900 transition-all shadow-lg hover:shadow-xl group"
                >
                  <div className="flex items-center gap-4">
                    <div className="text-4xl">🔐</div>
                    <div className="text-left">
                      <h3 className="text-xl font-bold mb-1">Espace Admin</h3>
                      <p className="text-sm text-gray-300">
                        Gestion des élèves et des notes
                      </p>
                    </div>
                    <div className="ml-auto text-2xl group-hover:translate-x-1 transition-transform">
                      →
                    </div>
                  </div>
                </button>
              </div>

              {/* Security Notice */}
              <div className="mt-6 text-center">
                <p className="text-sm text-textGray flex items-center justify-center gap-2">
                  <span>🔒</span>
                  Accès sécurisé – données confidentielles
                </p>
              </div>
            </>
          )}

          {mode === 'parent' && (
            <>
              <button
                onClick={() => {
                  setMode('choose')
                  setError('')
                  setMatricule('')
                }}
                className="text-primary hover:text-blue-800 flex items-center gap-2 mb-6"
              >
                <span>←</span> Retour
              </button>

              <div className="text-center mb-6">
                <div className="text-4xl mb-3">👨‍👩‍👧‍👦</div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Espace Parent
                </h2>
                <p className="text-textGray">
                  Entrez le matricule de votre enfant
                </p>
              </div>

              <form onSubmit={handleParentSubmit} className="space-y-6">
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
                  Consulter les résultats
                </button>

                {/* Demo Info */}
                <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                  <p className="text-xs text-blue-800 text-center">
                    <strong>Demo:</strong> MAT2024001 ou MAT2024002
                  </p>
                </div>
              </form>
            </>
          )}

          {mode === 'admin' && (
            <>
              <button
                onClick={() => {
                  setMode('choose')
                  setError('')
                  setPassword('')
                }}
                className="text-primary hover:text-blue-800 flex items-center gap-2 mb-6"
              >
                <span>←</span> Retour
              </button>

              <div className="text-center mb-6">
                <div className="text-4xl mb-3">🔐</div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Espace Administrateur
                </h2>
                <p className="text-textGray">
                  Connexion réservée aux administrateurs
                </p>
              </div>

              <form onSubmit={handleAdminSubmit} className="space-y-6">
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                    Mot de passe
                  </label>
                  <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Entrez votre mot de passe"
                    className="input-field"
                    autoFocus
                  />
                  {error && (
                    <p className="mt-2 text-sm text-danger">{error}</p>
                  )}
                </div>

                <button type="submit" className="btn-primary w-full">
                  Se connecter
                </button>

                {/* Demo Info */}
                <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                  <p className="text-xs text-yellow-800 text-center">
                    <strong>Demo:</strong> Mot de passe = admin2024
                  </p>
                </div>
              </form>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-6 text-blue-100 text-sm">
          <p>© 2024 Portail Scolaire - Tous droits réservés</p>
        </div>
      </div>
    </div>
  )
}
