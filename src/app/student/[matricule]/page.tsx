'use client'

import { useRouter } from 'next/navigation'
import { getStudentByMatricule } from '@/lib/mockData'
import ParentHeader from '@/components/ParentHeader'

export default function StudentProfile({ params }: { params: { matricule: string } }) {
  const { matricule } = params
  const router = useRouter()
  const student = getStudentByMatricule(matricule)

  if (!student) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-light via-white to-blue-50 flex items-center justify-center p-4">
        <div className="text-center bg-white rounded-3xl shadow-2xl p-8 sm:p-12 max-w-md">
          <div className="w-20 h-20 mx-auto mb-6 bg-red-100 rounded-full flex items-center justify-center">
            <svg className="w-10 h-10 text-danger" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-3">Élève non trouvé</h1>
          <p className="text-gray-600 mb-6">Le matricule "{matricule}" n'existe pas dans notre système.</p>
          <button 
            onClick={() => router.push('/')}
            className="w-full bg-gradient-to-r from-primary to-primary-dark text-white font-semibold py-3 px-6 rounded-xl hover:shadow-lg transition-all"
          >
            Retour à l'accueil
          </button>
        </div>
      </div>
    )
  }

  const cardClass = "card bg-gradient-to-br shadow-xl hover:shadow-2xl transition-all duration-300 h-[160px] sm:h-[180px]"
  const cardBodyClass = "card-body p-5 sm:p-6"
  const iconClass = "w-12 h-12 sm:w-14 sm:h-14 bg-base-100/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform"
  const titleClass = "card-title text-xl sm:text-2xl text-base-100 mb-1"
  const descClass = "text-base-100/90 text-xs sm:text-sm flex-grow-0"

  return (
    <div className="min-h-screen bg-base-200">
      <ParentHeader matricule={matricule} />
      <div className="h-20"></div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        {/* Welcome Banner */}
        <div className="hero bg-gradient-to-r from-primary to-secondary rounded-box shadow-xl mb-6 sm:mb-8">
          <div className="hero-content text-center sm:text-left py-8 sm:py-10 w-full">
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full">
              <div className="avatar placeholder">
                <div className="bg-base-100/20 text-base-100 rounded-2xl w-16 h-16 sm:w-20 sm:h-20">
                  <svg className="w-8 h-8 sm:w-10 sm:h-10" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3z" />
                  </svg>
                </div>
              </div>
              <div className="flex-1">
                <p className="text-base-100/80 text-sm mb-1">Bienvenue 👋</p>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-base-100">{student.firstName} {student.lastName}</h2>
                <div className="flex flex-wrap items-center gap-2 mt-2">
                  <div className="badge badge-lg bg-base-100/20 text-base-100 border-0">{student.class}</div>
                  <span className="hidden sm:inline text-base-100/80">•</span>
                  <span className="hidden sm:inline text-base-100/90 text-sm">{student.schoolYear}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
          {/* Notes */}
          <button onClick={() => router.push(`/student/${matricule}/grades`)} className={`${cardClass} from-info to-info-content group`}>
            <div className={cardBodyClass}>
              <div className={iconClass}>
                <svg className="w-6 h-6 sm:w-7 sm:h-7 text-base-100" fill="currentColor" viewBox="0 0 20 20"><path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" /><path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" /></svg>
              </div>
              <h3 className={titleClass}>Notes</h3>
              <p className={descClass}>Notes en temps réel</p>
            </div>
          </button>

          {/* Bulletins */}
          <button onClick={() => router.push(`/student/${matricule}/reports`)} className={`${cardClass} bg-gradient-to-br from-warning to-warning-content group`}>
            <div className="{cardBodyClass}">
              <div className={iconClass}>
                <svg className="w-6 h-6 sm:w-7 sm:h-7 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M9 2a2 2 0 00-2 2v8a2 2 0 002 2h6a2 2 0 002-2V6.414A2 2 0 0016.414 5L14 2.586A2 2 0 0012.586 2H9z" /><path d="M3 8a2 2 0 012-2v10h8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" /></svg>
              </div>
              <h3 className={titleClass}>Bulletins</h3>
              <p className={descClass}>Bulletins scolaires PDF</p>
              <div className={linkClass}><span>Voir</span><svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" /></svg></div>
            </div>
          </button>

          {/* Devoirs */}
          <button onClick={() => router.push(`/student/${matricule}/homework`)} className={`${cardClass} bg-gradient-to-br from-secondary to-secondary-content group`}>
            <div className="{cardBodyClass}">
              <div className={iconClass}>
                <svg className="w-6 h-6 sm:w-7 sm:h-7 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M4 3a1 1 0 00-1 1v12a1 1 0 001.555.832l3.889-2.333 3.889 2.333A1 1 0 0013 16V4a1 1 0 00-1-1H4z"/></svg>
              </div>
              <h3 className={titleClass}>Devoirs</h3>
              <p className={descClass}>Devoirs et échéances</p>
              <div className={linkClass}><span>Voir</span><svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" /></svg></div>
            </div>
          </button>

          {/* Annonces */}
          <button onClick={() => router.push(`/student/${matricule}/announcements`)} className={`${cardClass} bg-gradient-to-br from-accent to-accent-content group`}>
            <div className="{cardBodyClass}">
              <div className={iconClass}>
                <svg className="w-6 h-6 sm:w-7 sm:h-7 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M2 5a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2 2H8l-4 3v-3H4a2 2 0 01-2-2V5z"/></svg>
              </div>
              <h3 className={titleClass}>Annonces</h3>
              <p className={descClass}>Infos et avis importants</p>
              <div className={linkClass}><span>Voir</span><svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" /></svg></div>
            </div>
          </button>

          {/* Présence */}
          <button onClick={() => router.push(`/student/${matricule}/attendance`)} className={`${cardClass} bg-gradient-to-br from-info to-info-content group`}>
            <div className="{cardBodyClass}">
              <div className={iconClass}>
                <svg className="w-6 h-6 sm:w-7 sm:h-7 text-white" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" /></svg>
              </div>
              <h3 className={titleClass}>Présence</h3>
              <p className={descClass}>Assiduité et absences</p>
              <div className={linkClass}><span>Voir</span><svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" /></svg></div>
            </div>
          </button>

          {/* Comportement */}
          <button onClick={() => router.push(`/student/${matricule}/behavior`)} className={`${cardClass} bg-gradient-to-br from-error to-error-content group`}>
            <div className="{cardBodyClass}">
              <div className={iconClass}>
                <svg className="w-6 h-6 sm:w-7 sm:h-7 text-white" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
              </div>
              <h3 className={titleClass}>Comportement</h3>
              <p className={descClass}>Suivi comportement</p>
              <div className={linkClass}><span>Voir</span><svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" /></svg></div>
            </div>
          </button>

          {/* Finances */}
          <button onClick={() => router.push(`/student/${matricule}/finance`)} className={`${cardClass} bg-gradient-to-br from-success to-success-content group`}>
            <div className="{cardBodyClass}">
              <div className={iconClass}>
                <svg className="w-6 h-6 sm:w-7 sm:h-7 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z"/><path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd"/></svg>
              </div>
              <h3 className={titleClass}>Finances</h3>
              <p className={descClass}>Paiements et situation</p>
              <div className={linkClass}><span>Voir</span><svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" /></svg></div>
            </div>
          </button>

          {/* Progression - Larger */}
          <button onClick={() => router.push(`/student/${matricule}/progress`)} className={`${cardClass} bg-gradient-to-br from-secondary to-secondary-content group sm:col-span-2`}>
            <div className="{cardBodyClass} flex-row items-center">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white/20 backdrop-blur-sm rounded-xl sm:rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform flex-shrink-0">
                <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" /></svg>
              </div>
              <div className="flex-1">
                <h3 className={titleClass}>Progression</h3>
                <p className={descClass}>Graphiques d'évolution détaillés</p>
                <div className={linkClass}><span>Voir</span><svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" /></svg></div>
              </div>
            </div>
          </button>
        </div>

        {/* Info Footer */}
        <div className="alert shadow-lg mt-6 sm:mt-8">
          <svg className="w-6 h-6 text-success flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
          </svg>
          <span className="font-medium">Accès sécurisé - Portail Parents</span>
        </div>
      </main>
    </div>
  )
}
