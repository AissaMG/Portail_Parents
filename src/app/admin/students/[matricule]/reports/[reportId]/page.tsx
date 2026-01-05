'use client'

import { useRouter, useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import AdminLayout from '@/components/admin/AdminLayout'
import ProtectedRoute from '@/components/admin/ProtectedRoute'
import { getStudentByMatricule, getReportCardsByStudent, getGradesByStudent, mockStudents } from '@/lib/mockData'
import { getAuthUser, isParent } from '@/lib/auth'
import { generateBulletinPDF } from '@/lib/pdfGenerator'

export default function ReportViewPage() {
  const router = useRouter()
  const params = useParams()
  const { matricule, reportId } = params
  const [student, setStudent] = useState<typeof mockStudents[0] | null>(null)
  const authUser = getAuthUser()

  useEffect(() => {
    const studentData = getStudentByMatricule(matricule as string)
    if (!studentData) {
      router.push('/login')
      return
    }
    setStudent(studentData)

    if (isParent() && authUser?.matricule !== matricule) {
      router.push(`/admin/students/${authUser?.matricule}`)
    }
  }, [matricule, router, authUser])

  if (!student) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-blue-200 border-t-blue-600 mb-4"></div>
          <p className="text-gray-600 font-medium">Chargement...</p>
        </div>
      </div>
    )
  }

  const reportCards = getReportCardsByStudent(student.id)
  const report = reportCards.find(r => r.id === reportId)

  if (!report) {
    return (
      <ProtectedRoute allowedRoles={['admin', 'parent']}>
        <AdminLayout>
          <div className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Bulletin introuvable</h2>
              <button
                onClick={() => router.push(`/admin/students/${matricule}/reports`)}
                className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
              >
                Retour aux bulletins
              </button>
            </div>
          </div>
        </AdminLayout>
      </ProtectedRoute>
    )
  }

  const allGrades = getGradesByStudent(student.id)
  const trimesterGrades = allGrades.filter(g => g.trimester === report.trimester)

  // Group grades by subject
  const subjectDetails = Object.values(
    trimesterGrades.reduce((acc: any, grade) => {
      if (!acc[grade.subject]) {
        acc[grade.subject] = {
          subject: grade.subject,
          grades: [],
          coefficient: grade.coefficient,
          comments: []
        }
      }
      acc[grade.subject].grades.push(grade.grade)
      if (grade.comment) {
        acc[grade.subject].comments.push(grade.comment)
      }
      return acc
    }, {})
  ).map((detail: any) => ({
    subject: detail.subject,
    average: detail.grades.reduce((a: number, b: number) => a + b, 0) / detail.grades.length,
    coefficient: detail.coefficient,
    comment: detail.comments[0] || null
  }))

  const handleDownloadPDF = async () => {
    await generateBulletinPDF(student, report, subjectDetails)
  }

  return (
    <ProtectedRoute allowedRoles={['admin', 'parent']}>
      <AdminLayout>
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">

            {/* Header Actions */}
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={() => router.push(`/admin/students/${matricule}/reports`)}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
                </svg>
                Retour
              </button>
              <button
                onClick={handleDownloadPDF}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-semibold hover:from-green-700 hover:to-emerald-700 transition-all hover:scale-[1.02]"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
                Télécharger PDF
              </button>
            </div>

            {/* Bulletin Document */}
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">

              {/* Header Bleu */}
              <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-8 py-12 text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
                  <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-300 rounded-full blur-2xl"></div>
                </div>
                <div className="relative text-center">
                  <h1 className="text-4xl font-bold mb-2">BULLETIN SCOLAIRE</h1>
                  <p className="text-2xl font-semibold text-blue-100">Trimestre {report.trimester}</p>
                </div>
              </div>

              {/* Student Info */}
              <div className="bg-gradient-to-r from-gray-50 to-blue-50 px-8 py-6 border-b border-gray-200">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Élève</p>
                    <p className="text-lg font-bold text-gray-900">{student.firstName} {student.lastName}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Matricule</p>
                    <p className="text-lg font-bold text-gray-900">{student.matricule}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Classe</p>
                    <p className="text-lg font-bold text-gray-900">{student.class}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Année scolaire</p>
                    <p className="text-lg font-bold text-gray-900">{student.schoolYear}</p>
                  </div>
                </div>
              </div>

              {/* Grades Table */}
              <div className="px-8 py-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Notes par matière</h2>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gray-100 border-b-2 border-gray-300">
                        <th className="px-4 py-3 text-left text-sm font-bold text-gray-700">Matière</th>
                        <th className="px-4 py-3 text-center text-sm font-bold text-gray-700">Note</th>
                        <th className="px-4 py-3 text-center text-sm font-bold text-gray-700">Coefficient</th>
                        <th className="px-4 py-3 text-center text-sm font-bold text-gray-700">Points</th>
                        <th className="px-4 py-3 text-left text-sm font-bold text-gray-700">Appréciation</th>
                      </tr>
                    </thead>
                    <tbody>
                      {subjectDetails.map((detail: any, idx: number) => {
                        const points = detail.average * detail.coefficient
                        return (
                          <tr key={idx} className="border-b border-gray-200 hover:bg-gray-50">
                            <td className="px-4 py-4 text-sm font-semibold text-gray-900">{detail.subject}</td>
                            <td className="px-4 py-4 text-center">
                              <span className={`inline-block px-3 py-1 rounded-full text-sm font-bold ${
                                detail.average >= 16 ? 'bg-green-100 text-green-700' :
                                detail.average >= 14 ? 'bg-blue-100 text-blue-700' :
                                detail.average >= 10 ? 'bg-amber-100 text-amber-700' :
                                'bg-red-100 text-red-700'
                              }`}>
                                {detail.average.toFixed(1)}
                              </span>
                            </td>
                            <td className="px-4 py-4 text-center text-sm text-gray-700">{detail.coefficient}</td>
                            <td className="px-4 py-4 text-center text-sm font-semibold text-gray-900">{points.toFixed(2)}</td>
                            <td className="px-4 py-4 text-sm text-gray-600 italic">{detail.comment || '-'}</td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Average Section */}
              <div className="px-8 py-8 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
                <div className="text-center text-white">
                  <p className="text-lg font-medium mb-2">Moyenne générale du trimestre</p>
                  <p className="text-6xl font-bold">{report.average.toFixed(2)}<span className="text-3xl text-blue-100"> / 20</span></p>
                </div>
              </div>

              {/* Observations */}
              {report.observations && (
                <div className="px-8 py-8 bg-purple-50">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Observations</h3>
                  <p className="text-gray-700 leading-relaxed">{report.observations}</p>
                </div>
              )}

              {/* Footer */}
              <div className="px-8 py-6 bg-gray-50 border-t border-gray-200">
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <p>Document généré par le Portail École</p>
                  <p>{new Date().toLocaleDateString('fr-FR')}</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </AdminLayout>
    </ProtectedRoute>
  )
}
