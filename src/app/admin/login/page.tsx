'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function AdminLogin() {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    // Simuler une vérification (vous pouvez remplacer par une vraie authentification)
    setTimeout(() => {
      if (password === 'admin123' || password === 'admin') {
        // Stocker une session simple (vous pouvez utiliser des cookies ou JWT en production)
        localStorage.setItem('adminAuth', 'true')
        router.push('/admin/dashboard')
      } else {
        setError('Mot de passe incorrect')
        setLoading(false)
      }
    }, 500)
  }

  return (
    <div className="h-screen w-screen fixed inset-0 overflow-hidden">
      {/* Background avec dégradé bleu */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-blue-500 to-blue-700">
        {/* Pattern décoratif */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 border-4 border-white rounded-xl transform rotate-12"></div>
          <div className="absolute top-40 left-40 w-24 h-24 border-4 border-white rounded-xl transform -rotate-6"></div>
          <div className="absolute bottom-32 left-20 w-20 h-20 border-4 border-white rounded-xl transform rotate-45"></div>
          <div className="absolute top-60 right-32 w-28 h-28 border-4 border-white rounded-xl transform -rotate-12"></div>
          <div className="absolute bottom-20 right-20 w-24 h-24 border-4 border-white rounded-xl transform rotate-12"></div>
        </div>
      </div>

      {/* Bouton Accès Parent en haut à droite */}
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20">
        <button
          onClick={() => router.push('/')}
          className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white font-semibold py-2 px-4 sm:py-3 sm:px-6 rounded-lg transition-all border border-white/40 flex items-center gap-2 shadow-lg"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
          </svg>
          <span className="hidden sm:inline">Accès Parent</span>
          <span className="sm:hidden">Parent</span>
        </button>
      </div>

      {/* Contenu principal centré */}
      <div className="relative z-10 h-full w-full flex items-center justify-center px-4 py-8 overflow-y-auto">
        <div className="w-full max-w-md mx-auto my-auto">
          
          {/* Icône Admin */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl shadow-lg mb-4">
              <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" />
              </svg>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
              Accès Administrateur
            </h1>
            <p className="text-white/80 text-sm sm:text-base">
              Veuillez entrer votre mot de passe
            </p>
          </div>

          {/* Carte formulaire blanche */}
          <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label 
                  htmlFor="password" 
                  className="block text-sm font-semibold text-gray-700 mb-3"
                >
                  Mot de passe administrateur
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    setError('')
                  }}
                  className={`w-full px-4 py-3 border ${error ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-gray-900 placeholder-gray-400 text-base`}
                  placeholder="Entrez le mot de passe"
                  required
                  autoFocus
                />
                {error && (
                  <p className="mt-2 text-sm text-red-600 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {error}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 px-6 rounded-lg transition-all transform hover:scale-105 active:scale-95 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Vérification...</span>
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                    </svg>
                    <span>Se connecter</span>
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-gray-200">
              <p className="text-center text-sm text-gray-600 flex items-center justify-center gap-2">
                <svg className="w-5 h-5 text-blue-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                <span>Zone réservée aux administrateurs</span>
              </p>
            </div>
          </div>

          {/* Info demo */}
          <div className="mt-6 text-center text-white/80 text-sm bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <p className="font-semibold mb-1">💡 Mode Démo</p>
            <p>Mot de passe : <span className="bg-white/20 px-2 py-1 rounded font-mono">admin123</span></p>
          </div>
        </div>
      </div>
    </div>
  )
}
