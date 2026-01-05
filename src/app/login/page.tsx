'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { loginAsAdmin, loginAsParent } from '@/lib/auth'
import { getStudentByMatricule } from '@/lib/mockData'

export default function LoginPage() {
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    setTimeout(() => {
      // Vérifier d'abord si c'est un admin
      if (password === 'admin123' || password === 'admin') {
        loginAsAdmin()
        router.push('/admin/dashboard')
      }
      // Sinon vérifier si c'est un matricule valide (parent)
      else if (identifier && !password) {
        const student = getStudentByMatricule(identifier.toUpperCase())
        if (student) {
          loginAsParent(identifier.toUpperCase())
          router.push(`/admin/students/${identifier.toUpperCase()}`)
        } else {
          setError('Matricule non trouvé')
          setLoading(false)
        }
      }
      // Matricule avec mot de passe
      else {
        const student = getStudentByMatricule(identifier.toUpperCase())
        if (student) {
          loginAsParent(identifier.toUpperCase())
          router.push(`/admin/students/${identifier.toUpperCase()}`)
        } else {
          setError('Identifiants incorrects')
          setLoading(false)
        }
      }
    }, 500)
  }

  return (
    <div className="min-h-screen w-full relative overflow-hidden">
      {/* Background moderne avec animation */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700">
        {/* Cercles animés */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>

          {/* Grille décorative */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-20 left-10 w-32 h-32 border-2 border-white rounded-2xl transform rotate-12 animate-spin-slow"></div>
            <div className="absolute top-40 left-40 w-24 h-24 border-2 border-white rounded-2xl transform -rotate-6"></div>
            <div className="absolute bottom-32 left-20 w-20 h-20 border-2 border-white rounded-2xl transform rotate-45"></div>
            <div className="absolute top-60 right-32 w-28 h-28 border-2 border-white rounded-2xl transform -rotate-12"></div>
            <div className="absolute bottom-20 right-20 w-24 h-24 border-2 border-white rounded-2xl transform rotate-12 animate-spin-slow" style={{ animationDelay: '3s' }}></div>
          </div>
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
      </div>

      {/* Contenu */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-md">

          {/* Logo et titre */}
          <div className="text-center mb-8 animate-fade-in">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-white/20 backdrop-blur-lg rounded-3xl shadow-2xl mb-6 border border-white/30 transform hover:scale-110 transition-transform duration-300">
              <svg className="w-12 h-12 text-white drop-shadow-lg" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
              </svg>
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-3 tracking-tight">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-100">
                Portail École
              </span>
            </h1>

            <p className="text-white/90 text-base sm:text-lg font-medium">
              Bienvenue sur votre espace éducatif
            </p>
          </div>

          {/* Formulaire de connexion */}
          <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8 sm:p-10 border border-white/20 animate-slide-up">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Champ identifiant */}
              <div className="space-y-2">
                <label
                  htmlFor="identifier"
                  className="block text-sm font-bold text-gray-800 mb-2 flex items-center gap-2"
                >
                  <svg className="w-4 h-4 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                  Identifiant
                </label>
                <input
                  id="identifier"
                  type="text"
                  value={identifier}
                  onChange={(e) => {
                    setIdentifier(e.target.value)
                    setError('')
                  }}
                  className={`w-full px-5 py-4 border-2 ${error ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-gray-50'} rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 text-gray-900 placeholder-gray-500 text-base font-medium`}
                  placeholder="Matricule ou identifiant"
                  required
                  autoFocus
                />
              </div>

              {/* Champ mot de passe */}
              <div className="space-y-2">
                <label
                  htmlFor="password"
                  className="block text-sm font-bold text-gray-800 mb-2 flex items-center gap-2"
                >
                  <svg className="w-4 h-4 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                  </svg>
                  Mot de passe <span className="text-xs font-normal text-gray-500">(optionnel pour matricule)</span>
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    setError('')
                  }}
                  className={`w-full px-5 py-4 border-2 ${error ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-gray-50'} rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all duration-300 text-gray-900 placeholder-gray-500 text-base font-medium`}
                  placeholder="Votre mot de passe"
                />
              </div>

              {/* Message d'erreur */}
              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg animate-shake">
                  <p className="text-sm text-red-700 font-semibold flex items-center gap-2">
                    <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                    {error}
                  </p>
                </div>
              )}

              {/* Bouton de connexion */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:from-blue-400 disabled:to-indigo-400 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl active:scale-95 shadow-lg disabled:cursor-not-allowed flex items-center justify-center gap-3 group"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span className="text-lg">Connexion en cours...</span>
                  </>
                ) : (
                  <>
                    <span className="text-lg">Se connecter</span>
                    <svg className="w-6 h-6 transform group-hover:translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </>
                )}
              </button>
            </form>

            {/* Info d'aide */}
            <div className="mt-8 pt-6 border-t-2 border-gray-100">
              <div className="flex items-start gap-3 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
                <svg className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                <div className="text-sm text-gray-700 leading-relaxed">
                  <p className="font-bold mb-1">Aide connexion</p>
                  <p className="text-xs">Utilisez votre matricule d'élève ou vos identifiants personnels pour accéder à votre espace.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Info demo compacte */}
          <div className="mt-4 bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/20 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <p className="text-white/80 text-xs text-center mb-2 flex items-center justify-center gap-1">
              <svg className="w-3 h-3 text-yellow-300" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="font-semibold">Mode Démo</span>
            </p>
            <div className="flex items-center justify-center gap-3 text-xs text-white/90">
              <span>Admin: <code className="bg-white/20 px-2 py-0.5 rounded font-mono">admin123</code></span>
              <span className="text-white/50">|</span>
              <span>Matricule: <code className="bg-white/20 px-2 py-0.5 rounded font-mono">MAT2024001</code></span>
            </div>
          </div>
        </div>
      </div>

      {/* Animations CSS */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }

        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }

        .animate-slide-up {
          animation: slide-up 0.6s ease-out;
        }

        .animate-shake {
          animation: shake 0.4s ease-in-out;
        }

        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
      `}</style>
    </div>
  )
}
