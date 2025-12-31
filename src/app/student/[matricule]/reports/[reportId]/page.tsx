'use client'

import { useRouter } from 'next/navigation'
import { getStudentByMatricule, getReportCardsByStudent, getGradesByStudent } from '@/lib/mockData'
import { generateBulletinPDF } from '@/lib/pdfGenerator'

export default function ReportDetailPage({ params }: { params: { matricule: string; reportId: string } }) {
  const { matricule, reportId } = params
  const router = useRouter()
  const student = getStudentByMatricule(matricule)

  if (!student) {
    router.push('/')
    return null
  }

  const reportCards = getReportCardsByStudent(student.id)
  const report = reportCards.find(r => r.id === reportId)

  if (!report) {
    router.push(`/student/${matricule}/reports`)
    return null
  }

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

  const getGradeColor = (grade: number) => {
    if (grade >= 15) return 'text-green-600'
    if (grade >= 13) return 'text-primary'
    if (grade >= 10) return 'text-orange-600'
    return 'text-red-600'
  }

  const handleDownload = () => {
    // Générer le PDF du bulletin
    generateBulletinPDF(student, report, subjectDetails)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* Header Fixe */}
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
            <button 
              onClick={handleDownload}
              className="bg-primary hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold text-sm flex items-center gap-2 transition-all"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
              Télécharger
            </button>
          </div>
        </div>
      </header>

      {/* Spacer pour compenser le header fixe */}
      <div className="h-[73px]"></div>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <button 
            onClick={() => router.push(`/student/${matricule}/reports`)}
            className="text-primary hover:text-primary-dark flex items-center gap-2 font-medium transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
            Retour aux bulletins
          </button>
        </div>

        {/* Bulletin Card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Header du bulletin - Design moderne */}
          <div className="bg-gradient-to-r from-primary to-primary-dark px-8 py-8 text-white">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 2a2 2 0 00-2 2v8a2 2 0 002 2h6a2 2 0 002-2V6.414A2 2 0 0016.414 5L14 2.586A2 2 0 0012.586 2H9z" />
                    <path d="M3 8a2 2 0 012-2v10h8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" />
                  </svg>
                </div>
                <div>
                  <h1 className="text-3xl font-bold mb-1">Bulletin Scolaire</h1>
                  <p className="text-white/90 text-lg">Trimestre {report.trimester}</p>
                </div>
              </div>
              <button 
                onClick={handleDownload}
                className="hidden sm:flex items-center gap-2 bg-white/20 backdrop-blur-sm hover:bg-white/30 px-6 py-3 rounded-xl font-semibold transition-all"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
                Télécharger
              </button>
            </div>

            {/* Info étudiant dans le header */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
                <p className="text-white/70 text-xs mb-1">Élève</p>
                <p className="font-bold text-sm">{student.firstName} {student.lastName}</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
                <p className="text-white/70 text-xs mb-1">Matricule</p>
                <p className="font-bold text-sm">{student.matricule}</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
                <p className="text-white/70 text-xs mb-1">Classe</p>
                <p className="font-bold text-sm">{student.class}</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
                <p className="text-white/70 text-xs mb-1">Année scolaire</p>
                <p className="font-bold text-sm">2023 / 2024</p>
              </div>
            </div>
          </div>

          {/* Corps du bulletin */}
          <div className="p-8">

          {/* Notes par matière - Style tableau moderne */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                  <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
                </svg>
              </div>
              Notes par matière
            </h3>
            
            {/* Tableau des notes */}
            <div className="overflow-hidden rounded-2xl border-2 border-gray-200">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">Matière</th>
                    <th className="px-6 py-4 text-center text-sm font-bold text-gray-700">Note</th>
                    <th className="px-6 py-4 text-center text-sm font-bold text-gray-700">Coefficient</th>
                    <th className="px-6 py-4 text-center text-sm font-bold text-gray-700">Trimestre</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {subjectDetails.map((detail, index) => (
                    <tr key={index} className="hover:bg-blue-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <span className="font-semibold text-gray-900">{detail.subject}</span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className={`inline-flex items-center justify-center px-4 py-2 rounded-xl text-white font-bold text-lg shadow-md ${
                          detail.average >= 15 ? 'bg-gradient-to-r from-teal-500 to-teal-600' :
                          detail.average >= 13 ? 'bg-gradient-to-r from-orange-500 to-orange-600' :
                          detail.average >= 10 ? 'bg-gradient-to-r from-yellow-500 to-yellow-600' :
                          'bg-gradient-to-r from-red-500 to-red-600'
                        }`}>
                          {detail.average.toFixed(1).replace('.', ',')}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center text-gray-700 font-medium">
                        {detail.coefficient}
                      </td>
                      <td className="px-6 py-4 text-center text-gray-600">
                        {report.trimester}ème B
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Moyenne générale - Card mise en avant */}
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-xl p-8 text-white mb-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-lg mb-2">Moyenne générale du trimestre</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-6xl font-bold">{report.average.toFixed(2).replace('.', ',')}</span>
                  <span className="text-3xl text-white/80">/20</span>
                </div>
              </div>
              <div className="hidden sm:block w-32 h-32 bg-white/10 backdrop-blur-sm rounded-3xl flex items-center justify-center">
                <svg className="w-16 h-16 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Observations et appréciation */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 border-2 border-purple-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                </div>
                <h4 className="font-bold text-gray-900 text-lg">Appréciation</h4>
              </div>
              <p className="text-gray-700 leading-relaxed">
                {report.average >= 15 
                  ? "Excellent travail ! L'élève montre une grande maîtrise des compétences. Continue sur cette lancée !"
                  : report.average >= 13
                  ? "Bon travail dans l'ensemble. L'élève fait preuve de sérieux. Continue tes efforts !"
                  : report.average >= 10
                  ? "Résultats satisfaisants mais peut mieux faire. Un peu plus de travail permettrait d'améliorer les résultats."
                  : "Les résultats nécessitent une attention particulière. L'élève doit redoubler d'efforts et demander de l'aide si nécessaire."}
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 border-2 border-green-200">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <h4 className="font-bold text-gray-900 text-lg">Validation</h4>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700 font-medium">Bulletin validé</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700 font-medium">Année: 2023/2024</span>
                </div>
                <div className="mt-4 pt-4 border-t border-green-200">
                  <p className="text-sm text-gray-600">Date d'édition: {new Date().toLocaleDateString('fr-FR')}</p>
                </div>
              </div>
            </div>
          </div>
          </div>
        </div>
      </main>
    </div>
  )
}
