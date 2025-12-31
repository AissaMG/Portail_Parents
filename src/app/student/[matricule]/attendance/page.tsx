'use client'

import ParentHeader from '@/components/ParentHeader'
import { useRouter } from 'next/navigation'
import { getStudentByMatricule, getAttendancesByStudent } from '@/lib/mockData'

export default function StudentAttendancePage({ params }: { params: { matricule: string } }) {
  const { matricule } = params
  const router = useRouter()
  const student = getStudentByMatricule(matricule)

  if (!student) {
    router.push('/')
    return null
  }

  const items = getAttendancesByStudent(student.id)

  const summary = {
    total: items.length,
    present: items.filter(a => a.status === 'PRESENT').length,
    retard: items.filter(a => a.status === 'RETARD').length,
    absent: items.filter(a => a.status === 'ABSENT').length,
  }

  const tauxPresence = summary.total > 0 ? ((summary.present / summary.total) * 100).toFixed(1) : '0'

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
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Présence & Assiduité</h1>
          <p className="text-sm sm:text-base text-gray-600">Classe {student.class} — {student.firstName} {student.lastName}</p>
        </div>

        {/* Résumé */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-2xl sm:rounded-3xl shadow-lg p-4 border-l-4 border-blue-500">
            <div className="text-sm text-gray-500 mb-1">Taux de présence</div>
            <div className="text-2xl font-bold text-primary">{tauxPresence}%</div>
          </div>
          <div className="bg-white rounded-2xl sm:rounded-3xl shadow-lg p-4 border-l-4 border-green-500">
            <div className="text-sm text-gray-500 mb-1">Présent</div>
            <div className="text-2xl font-bold text-green-600">{summary.present}</div>
          </div>
          <div className="bg-white rounded-2xl sm:rounded-3xl shadow-lg p-4 border-l-4 border-amber-500">
            <div className="text-sm text-gray-500 mb-1">Retards</div>
            <div className="text-2xl font-bold text-amber-600">{summary.retard}</div>
          </div>
          <div className="bg-white rounded-2xl sm:rounded-3xl shadow-lg p-4 border-l-4 border-red-500">
            <div className="text-sm text-gray-500 mb-1">Absences</div>
            <div className="text-2xl font-bold text-red-600">{summary.absent}</div>
          </div>
        </div>

        {/* Historique */}
        <div className="bg-white rounded-2xl sm:rounded-3xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Historique des présences</h2>
          {items.length === 0 ? (
            <div className="text-center py-12 text-gray-500">Aucune donnée de présence</div>
          ) : (
            <div className="space-y-3">
              {items.map((a)=>{
                const tagCls = a.status === 'PRESENT' ? 'bg-green-100 text-green-700' : a.status === 'RETARD' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                const icon = a.status === 'PRESENT' ? '✅' : a.status === 'RETARD' ? '⏰' : '❌'
                const label = a.status === 'PRESENT' ? 'Présent' : a.status === 'RETARD' ? 'Retard' : 'Absent'
                return (
                  <div key={a.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-4">
                      <div className="text-3xl">{icon}</div>
                      <div>
                        <div className="font-medium text-gray-900">
                          {new Date(a.date).toLocaleDateString('fr-FR', { weekday:'long', day:'2-digit', month:'long', year:'numeric'})}
                        </div>
                        {a.reason && <div className="text-sm text-gray-600 mt-1">Raison: {a.reason}</div>}
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${tagCls}`}>{label}</span>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
