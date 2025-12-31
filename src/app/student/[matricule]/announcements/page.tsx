'use client'

import ParentHeader from '@/components/ParentHeader'
import { useRouter } from 'next/navigation'
import { getStudentByMatricule, getAnnouncementsForStudent } from '@/lib/mockData'

export default function StudentAnnouncementsPage({ params }: { params: { matricule: string } }) {
  const { matricule } = params
  const router = useRouter()
  const student = getStudentByMatricule(matricule)

  if (!student) {
    router.push('/')
    return null
  }

  const items = getAnnouncementsForStudent(student)

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-light via-white to-blue-50">
      <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-200 backdrop-blur-sm bg-white/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
                </svg>
              </div>
              <span className="text-xl font-bold text-gray-900">Portail Parents</span>
            </div>
            <div className="flex items-center gap-4">
              <button onClick={() => router.push(`/student/${matricule}`)} className="text-gray-600 hover:text-primary transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="h-20"></div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
        <div className="mb-6">
          <button onClick={() => router.push(`/student/${matricule}`)} className="text-primary hover:text-primary-dark flex items-center gap-2 font-medium">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
            Retour
          </button>
        </div>

        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Annonces</h1>
          <p className="text-sm sm:text-base text-gray-600">Classe {student.class} — {student.firstName} {student.lastName}</p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {items.length === 0 ? (
            <div className="bg-white rounded-2xl sm:rounded-3xl shadow-lg p-8 text-center text-gray-500">Aucune annonce</div>
          ) : items.sort((a,b)=> new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()).map((a)=>{
            const tagCls = a.type === 'AVIS' ? 'bg-amber-100 text-amber-700' : a.type === 'EVENT' ? 'bg-indigo-100 text-indigo-700' : 'bg-blue-100 text-blue-700'
            return (
              <div key={a.id} className="bg-white rounded-2xl sm:rounded-3xl shadow-lg p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs text-textGray mb-1">{a.class || 'Toute l\'école'} • {new Date(a.publishedAt).toLocaleString('fr-FR')}</div>
                    <h3 className="text-lg font-bold text-gray-900">{a.title}</h3>
                    <p className="text-gray-700 mt-2 whitespace-pre-line">{a.content}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${tagCls}`}>{a.type}</span>
                </div>
              </div>
            )
          })}
        </div>
      </main>
    </div>
  )
}
