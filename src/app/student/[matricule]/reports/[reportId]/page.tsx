'use client'

import { useRouter } from 'next/navigation'
import { getStudentByMatricule, getReportCardsByStudent, getGradesByStudent } from '@/lib/mockData'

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
    if (grade >= 13) return 'text-blue-600'
    if (grade >= 10) return 'text-orange-600'
    return 'text-red-600'
  }

  const handleDownload = () => {
    // Créer un contenu de bulletin simple
    const bulletinContent = `
BULLETIN SCOLAIRE - TRIMESTRE ${report.trimester}
========================================

Élève: ${student.firstName} ${student.lastName}
Matricule: ${student.matricule}
Classe: ${student.class}
Année scolaire: 2023 / 2024

NOTES PAR MATIÈRE
========================================

${subjectDetails.map(detail => `
${detail.subject}
  Moyenne: ${detail.average.toFixed(2)}/20
  Coefficient: ${detail.coefficient}
  Notes: ${detail.grades.map(g => g.grade).join(', ')}
`).join('\n')}

========================================
MOYENNE GÉNÉRALE: ${report.average.toFixed(2)}/20
========================================
    `.trim()

    // Créer un blob et télécharger
    const blob = new Blob([bulletinContent], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `Bulletin_T${report.trimester}_${student.matricule}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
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
            <button 
              onClick={handleDownload}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold text-sm flex items-center gap-2 transition-all"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
              Télécharger
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <button 
            onClick={() => router.push(`/student/${matricule}/reports`)}
            className="text-blue-600 hover:text-blue-700 flex items-center gap-2 font-medium"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
            </svg>
            Retour aux bulletins
          </button>
        </div>

        {/* Bulletin Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          {/* Header du bulletin */}
          <div className="text-center mb-8 pb-6 border-b-2 border-gray-200">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Bulletin Scolaire</h1>
            <h2 className="text-xl text-gray-700 mb-4">Trimestre {report.trimester}</h2>
            <div className="grid grid-cols-2 gap-4 max-w-xl mx-auto text-left bg-gray-50 p-4 rounded-lg">
              <div>
                <p className="text-sm text-gray-500">Élève</p>
                <p className="font-semibold">{student.firstName} {student.lastName}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Matricule</p>
                <p className="font-semibold">{student.matricule}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Classe</p>
                <p className="font-semibold">{student.class}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Année scolaire</p>
                <p className="font-semibold">2023 / 2024</p>
              </div>
            </div>
          </div>

          {/* Notes par matière */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Notes par matière</h3>
            <div className="space-y-4">
              {subjectDetails.map((detail, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-gray-900">{detail.subject}</h4>
                    <span className={`text-2xl font-bold ${getGradeColor(detail.average)}`}>
                      {detail.average.toFixed(2)}/20
                    </span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Coefficient: {detail.coefficient}</span>
                    <span>Notes: {detail.grades.map(g => g.grade).join(', ')}</span>
                  </div>
                  {detail.grades[0].comment && (
                    <p className="text-sm text-gray-600 mt-2 italic">{detail.grades[0].comment}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Moyenne générale */}
          <div className="bg-blue-50 rounded-lg p-6 text-center border-2 border-blue-200">
            <p className="text-lg text-gray-700 mb-2">Moyenne générale</p>
            <p className="text-4xl font-bold text-blue-600">{report.average.toFixed(2)}/20</p>
          </div>

          {/* Observations */}
          <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
            <h4 className="font-semibold text-gray-900 mb-2">Observations</h4>
            <p className="text-sm text-gray-700">
              {report.average >= 15 
                ? "Excellent travail ! Continue ainsi."
                : report.average >= 13
                ? "Bon travail, continue tes efforts."
                : report.average >= 10
                ? "Résultats satisfaisants, peut mieux faire."
                : "Doit redoubler d'efforts."}
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
