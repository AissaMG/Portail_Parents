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
    <div className="h-screen w-screen fixed inset-0 overflow-hidden">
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
      <div className="relative z-10 h-full w-full flex items-center justify-center px-4 py-8 overflow-y-auto">
        <div className="w-full max-w-4xl mx-auto my-auto">
          
          {/* Section héro avec icônes */}
          <div className="text-center mb-8 sm:mb-12">
            {/* Logo/Icône principal */}
            <div className="inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 bg-white/20 backdrop-blur-sm rounded-3xl shadow-2xl mb-6">
              <svg className="w-12 h-12 sm:w-14 sm:h-14 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
              </svg>
            </div>

            {/* Titre principal */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
              Consultez les résultats<br />
              scolaires de votre enfant
            </h1>
            <p className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto">
              Accédez facilement aux notes, bulletins et progression de votre enfant
            </p>
          </div>

          {/* Carte formulaire blanche avec design amélioré */}
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden max-w-2xl mx-auto">
            {/* Header de la carte */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-4 sm:px-8 sm:py-5">
              <h2 className="text-xl sm:text-2xl font-bold text-white text-center">Connexion Parent</h2>
            </div>

            {/* Formulaire */}
            <div className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label 
                    htmlFor="matricule" 
                    className="block text-sm font-bold text-gray-700 mb-3"
                  >
                    Numéro de matricule de l'élève
                  </label>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <input
                        id="matricule"
                        type="text"
                        value={matricule}
                        onChange={(e) => setMatricule(e.target.value)}
                        className="w-full pl-10 pr-4 py-3.5 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-gray-900 placeholder-gray-400 text-base font-medium"
                        placeholder="Ex: MAT2024001"
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      className="sm:w-auto w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-bold py-3.5 px-8 rounded-xl transition-all transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl whitespace-nowrap"
                    >
                      <span className="flex items-center justify-center gap-2">
                        Consulter
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      </span>
                    </button>
                  </div>
                </div>
              </form>

              {/* Features */}
              {/* <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl">
                  <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                      <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-700">Notes</p>
                    <p className="text-xs text-gray-600">En temps réel</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl">
                  <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 2a2 2 0 00-2 2v8a2 2 0 002 2h6a2 2 0 002-2V6.414A2 2 0 0016.414 5L14 2.586A2 2 0 0012.586 2H9z" />
                      <path d="M3 8a2 2 0 012-2v10h8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-700">Bulletins</p>
                    <p className="text-xs text-gray-600">Téléchargeables</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-xl">
                  <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-700">Progression</p>
                    <p className="text-xs text-gray-600">Graphiques</p>
                  </div>
                </div>
              </div> */}

              {/* Security notice */}
              {/* <div className="mt-6 pt-5 border-t-2 border-gray-100">
                <p className="text-center text-sm text-gray-600 flex items-center justify-center gap-2">
                  <svg className="w-5 h-5 text-green-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="font-medium">Connexion sécurisée - Données protégées</span>
                </p>
              </div> */}
            </div>

            {/* Footer de la carte */}
            <div className="bg-gray-50 px-6 py-4 sm:px-8">
              <p className="text-center text-sm text-gray-600">
                💡 <span className="font-semibold">Mode démo :</span> Utilisez le matricule{' '}
                <span className="inline-flex items-center bg-blue-100 text-blue-800 px-3 py-1 rounded-lg font-mono font-bold text-xs">
                  MAT2024001
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
