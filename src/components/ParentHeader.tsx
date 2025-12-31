'use client'

import { useRouter } from 'next/navigation'

interface ParentHeaderProps {
  matricule: string
  showBack?: boolean
}

export default function ParentHeader({ matricule, showBack = false }: ParentHeaderProps) {
  const router = useRouter()

  return (
    <div className="navbar bg-base-100 shadow-lg fixed top-0 z-50">
      <div className="navbar-start">
        <div className="avatar placeholder">
          <div className="bg-primary text-primary-content rounded-xl w-10 sm:w-12">
            <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3z" />
            </svg>
          </div>
        </div>
        <div className="ml-3 hidden sm:block">
          <div className="text-lg font-bold">Portail Parents</div>
          <div className="text-xs opacity-60">Suivi scolaire</div>
        </div>
      </div>
      
      <div className="navbar-end gap-2">
        {showBack && (
          <button onClick={() => router.push(`/student/${matricule}`)} className="btn btn-ghost btn-sm">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
            <span className="hidden sm:inline ml-1">Retour</span>
          </button>
        )}
        <button onClick={() => router.push('/')} className="btn btn-ghost btn-sm text-error" title="Déconnexion">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd" />
          </svg>
          <span className="hidden sm:inline ml-1">Quitter</span>
        </button>
      </div>
    </div>
  )
}
