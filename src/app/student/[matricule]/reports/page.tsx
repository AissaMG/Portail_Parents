'use client'

import { useRouter } from 'next/navigation'
import { getStudentByMatricule, getReportCardsByStudent, getGradesByStudent } from '@/lib/mockData'
import { generateBulletinPDF } from '@/lib/pdfGenerator'

export default function ReportsPage({ params }: { params: { matricule: string } }) {
  const { matricule } = params
  const router = useRouter()
  const student = getStudentByMatricule(matricule)

  if (!student) {
    router.push('/')
    return null
  }

  const reportCards = getReportCardsByStudent(student.id)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* Header Fixe */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-200 backdrop-blur-sm bg-white/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
                </svg>
              </div>
              <span className="text-xl font-bold text-gray-900">Portail Parents</span>
            </div>
            <button className="text-gray-600 hover:text-gray-900">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Spacer pour compenser le header fixe */}
      <div className="h-[73px]"></div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <button 
            onClick={() => router.push(`/student/${matricule}`)}
            className="text-blue-600 hover:text-blue-700 flex items-center gap-2 font-medium transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
            Retour
          </button>
        </div>

        {/* Hero Banner */}
        <div className="mb-8 bg-gradient-to-r from-orange-500 to-orange-600 rounded-3xl shadow-xl p-6 sm:p-8 text-white">
          <div className="flex items-center gap-4">
            <div className="hidden sm:block w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 2a2 2 0 00-2 2v8a2 2 0 002 2h6a2 2 0 002-2V6.414A2 2 0 0016.414 5L14 2.586A2 2 0 0012.586 2H9z" />
                <path d="M3 8a2 2 0 012-2v10h8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" />
              </svg>
            </div>
            <div className="flex-1">
              <h1 className="text-3xl sm:text-4xl font-bold mb-2">Bulletins Scolaires</h1>
              <p className="text-white/90 text-sm sm:text-base">Consultez et téléchargez les bulletins par trimestre</p>
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Bulletin Cards - Grid moderne */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reportCards.map((report, index) => {
              const colors = [
                { from: 'from-blue-500', to: 'to-blue-600', bg: 'bg-blue-50', text: 'text-blue-600' },
                { from: 'from-purple-500', to: 'to-purple-600', bg: 'bg-purple-50', text: 'text-purple-600' },
                { from: 'from-teal-500', to: 'to-teal-600', bg: 'bg-teal-50', text: 'text-teal-600' }
              ];
              const color = colors[index % 3];
              
              return (
                <div key={report.id} className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all overflow-hidden group">
                  {/* Header coloré */}
                  <div className={`bg-gradient-to-r ${color.from} ${color.to} p-6 text-white relative overflow-hidden`}>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
                    
                    <div className="relative">
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                          <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9 2a2 2 0 00-2 2v8a2 2 0 002 2h6a2 2 0 002-2V6.414A2 2 0 0016.414 5L14 2.586A2 2 0 0012.586 2H9z" />
                          </svg>
                        </div>
                        <span className="text-white/80 text-sm font-medium">2023 / 2024</span>
                      </div>
                      <h3 className="text-2xl font-bold mb-2">Trimestre {report.trimester}</h3>
                      <p className="text-white/90 text-sm">Bulletin scolaire</p>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6">
                    {/* Moyenne */}
                    <div className={`${color.bg} rounded-2xl p-4 mb-6`}>
                      <p className="text-sm text-gray-600 mb-1">Moyenne générale</p>
                      <div className="flex items-baseline gap-2">
                        <span className={`text-4xl font-bold ${color.text}`}>
                          {report.average.toFixed(1).replace('.', ',')}
                        </span>
                        <span className="text-2xl text-gray-500">/20</span>
                      </div>
                    </div>

                    {/* Statistiques */}
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Date:</span>
                        <span className="font-medium text-gray-900">{report.trimester === 1 ? 'Déc 2023' : report.trimester === 2 ? 'Mars 2024' : 'Juin 2024'}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Statut:</span>
                        <span className="inline-flex items-center gap-1 text-green-600 font-medium">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          Validé
                        </span>
                      </div>
                    </div>

                    {/* Boutons d'action */}
                    <div className="flex gap-2">
                      <button 
                        className={`flex-1 bg-gradient-to-r ${color.from} ${color.to} hover:opacity-90 text-white px-4 py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all shadow-md hover:shadow-lg group-hover:scale-105`}
                        onClick={() => router.push(`/student/${matricule}/reports/${report.id}`)}
                      >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                          <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                        </svg>
                        Voir
                      </button>
                      <button 
                        className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all"
                        onClick={() => {
                        // Récupérer les notes pour ce trimestre
                        const allGrades = getGradesByStudent(student.id)
                        const trimesterGrades = allGrades.filter(g => g.trimester === report.trimester)
                        
                        // Group by subject
                        const gradesBySubject = trimesterGrades.reduce((acc, grade) => {
                          if (!acc[grade.subject]) {
                            acc[grade.subject] = []
                          }
                          acc[grade.subject].push(grade)
                          return acc
                        }, {} as Record<string, typeof trimesterGrades>)
                        
                        // Calculate average per subject
                        const subjectDetails = Object.entries(gradesBySubject).map(([subject, grades]) => {
                          const avg = grades.reduce((sum, g) => sum + g.grade, 0) / grades.length
                          const coef = grades[0].coefficient
                          return {
                            subject,
                            average: avg,
                            coefficient: coef,
                            grades: grades
                          }
                        })
                        
                        // Générer le PDF
                        generateBulletinPDF(student, report, subjectDetails)
                      }}
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </button>
                    </div>
                  </div>
                </div>
              );
            })}

            {reportCards.length === 0 && (
              <div className="md:col-span-3 bg-white rounded-3xl shadow-lg p-12 text-center">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 2a2 2 0 00-2 2v8a2 2 0 002 2h6a2 2 0 002-2V6.414A2 2 0 0016.414 5L14 2.586A2 2 0 0012.586 2H9z" />
                    <path d="M3 8a2 2 0 012-2v10h8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Aucun bulletin disponible</h3>
                <p className="text-gray-600">Les bulletins seront disponibles à la fin de chaque trimestre</p>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Navigation - Mobile */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 md:hidden">
          <div className="flex justify-around items-center py-3 px-4">
            <button className="flex flex-col items-center gap-1" onClick={() => router.push(`/student/${matricule}`)}>
              <svg className="w-6 h-6 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
              </svg>
            </button>
            <button className="flex flex-col items-center gap-1" onClick={() => router.push(`/student/${matricule}/grades`)}>
              <svg className="w-6 h-6 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
              </svg>
            </button>
            <button className="flex flex-col items-center gap-1">
              <svg className="w-6 h-6 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
              </svg>
            </button>
            <button className="flex flex-col items-center gap-1">
              <svg className="w-6 h-6 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
