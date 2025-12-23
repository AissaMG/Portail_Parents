'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Home() {
  const [matricule, setMatricule] = useState('')
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (matricule.trim()) {
      router.push(`/student/${matricule}`)
    }
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background avec dégradé bleu */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-blue-500 to-blue-700">
        {/* Pattern décoratif - Éléments géométriques */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-32 h-32 border-4 border-white rounded-xl transform rotate-12"></div>
          <div className="absolute top-40 left-40 w-24 h-24 border-4 border-white rounded-xl transform -rotate-6"></div>
          <div className="absolute bottom-32 left-20 w-20 h-20 border-4 border-white rounded-xl transform rotate-45"></div>
          <div className="absolute top-60 right-32 w-28 h-28 border-4 border-white rounded-xl transform -rotate-12"></div>
          <div className="absolute bottom-20 right-20 w-24 h-24 border-4 border-white rounded-xl transform rotate-12"></div>
        </div>
      </div>

      {/* Bouton Accès Admin en haut à droite */}
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20">
        <button
          onClick={() => router.push('/admin/login')}
          className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white font-semibold py-2 px-4 sm:py-3 sm:px-6 rounded-lg transition-all border border-white/40 flex items-center gap-2 shadow-lg"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" />
          </svg>
          <span className="hidden sm:inline">Accès Admin</span>
          <span className="sm:hidden">Admin</span>
        </button>
      </div>

      {/* Contenu principal centré */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-2xl mx-auto text-center">
          
          {/* Titre principal */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-8 sm:mb-12">
            Consultez les résultats<br />
            scolaires de votre enfant
          </h1>

          {/* Carte formulaire blanche */}
          <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 max-w-xl mx-auto">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label 
                  htmlFor="matricule" 
                  className="block text-sm font-semibold text-gray-700 mb-3 text-left"
                >
                  Numéro de matricule
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    id="matricule"
                    type="text"
                    value={matricule}
                    onChange={(e) => setMatricule(e.target.value)}
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-gray-900 placeholder-gray-400 text-base"
                    placeholder="Numéro de matricule"
                    required
                  />
                  <button
                    type="submit"
                    className="sm:w-auto w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-all transform hover:scale-105 active:scale-95 shadow-md hover:shadow-lg whitespace-nowrap"
                  >
                    Consulter
                  </button>
                </div>
              </div>
            </form>

            <div className="mt-6 pt-5 border-t border-gray-200">
              <p className="text-center text-sm text-gray-600 flex items-center justify-center gap-2">
                <svg className="w-5 h-5 text-blue-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                </svg>
                <span>Accès sécurisé - réservé aux parents</span>
              </p>
            </div>
          </div>

          {/* Info demo en bas */}
          <div className="mt-6 text-white/80 text-sm">
            <p>💡 <span className="font-semibold">Demo:</span> Utilisez le matricule <span className="bg-white/20 px-2 py-1 rounded font-mono">MAT2024001</span></p>
          </div>
        </div>
      </div>
    </div>
  )
}
