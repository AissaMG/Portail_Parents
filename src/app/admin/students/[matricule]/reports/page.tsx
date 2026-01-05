'use client'

import { useRouter, useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import AdminLayout from '@/components/admin/AdminLayout'
import ProtectedRoute from '@/components/admin/ProtectedRoute'
import { getStudentByMatricule, getReportCardsByStudent, getGradesByStudent, mockStudents } from '@/lib/mockData'
import { getAuthUser, isParent } from '@/lib/auth'
import { generateBulletinPDF } from '@/lib/pdfGenerator'

export default function ReportsPage() {
  const router = useRouter()
  const params = useParams()
  const { matricule } = params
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

  const getSubjectDetails = (report: typeof reportCards[0]) => {
    const allGrades = getGradesByStudent(student.id)
    const trimesterGrades = allGrades.filter(g => g.trimester === report.trimester)

    // Group grades by subject
    return Object.values(
      trimesterGrades.reduce((acc: any, grade) => {
        if (!acc[grade.subject]) {
          acc[grade.subject] = {
            subject: grade.subject,
            grades: [],
            coefficient: grade.coefficient
          }
        }
        acc[grade.subject].grades.push(grade.grade)
        return acc
      }, {})
    ).map((detail: any) => ({
      subject: detail.subject,
      average: detail.grades.reduce((a: number, b: number) => a + b, 0) / detail.grades.length,
      coefficient: detail.coefficient
    }))
  }

  const handleDownloadPDF = async (report: typeof reportCards[0]) => {
    const subjectDetails = getSubjectDetails(report)
    await generateBulletinPDF(student, report, subjectDetails)
  }

  return (
    <ProtectedRoute allowedRoles={['admin', 'parent']}>
      <AdminLayout>
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">

            {/* Header */}
            <div className="mb-8">
              <button
                onClick={() => router.push(`/admin/students/${matricule}`)}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-4 transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
                </svg>
                Retour
              </button>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 2a2 2 0 00-2 2v8a2 2 0 002 2h6a2 2 0 002-2V6.414A2 2 0 0016.414 5L14 2.586A2 2 0 0012.586 2H9z" />
                  </svg>
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">Bulletins scolaires</h1>
                  <p className="text-gray-600">{student.firstName} {student.lastName} - {student.class}</p>
                </div>
              </div>
            </div>

            {/* Report Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reportCards.map((report) => (
                <div key={report.id} className="bg-white rounded-3xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-1">Trimestre {report.trimester}</h3>
                      <p className="text-sm text-gray-500">Année {student.schoolYear}</p>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      report.average >= 16 ? 'bg-green-100 text-green-700' :
                      report.average >= 14 ? 'bg-blue-100 text-blue-700' :
                      report.average >= 10 ? 'bg-amber-100 text-amber-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {report.average >= 16 ? 'Excellent' :
                       report.average >= 14 ? 'Très bien' :
                       report.average >= 10 ? 'Bien' : 'À améliorer'}
                    </div>
                  </div>

                  <div className="mb-6">
                    <div className="text-center mb-2">
                      <div className={`text-5xl font-bold ${
                        report.average >= 16 ? 'text-green-600' :
                        report.average >= 14 ? 'text-blue-600' :
                        report.average >= 10 ? 'text-amber-600' :
                        'text-red-600'
                      }`}>
                        {report.average.toFixed(2)}
                        <span className="text-2xl text-gray-400">/20</span>
                      </div>
                      <p className="text-sm text-gray-600">Moyenne générale</p>
                    </div>
                  </div>

                  {report.observations && (
                    <div className="mb-4 p-4 bg-gray-50 rounded-xl">
                      <p className="text-sm text-gray-700 italic">{report.observations}</p>
                    </div>
                  )}

                  <div className="space-y-2">
                    <button
                      onClick={() => router.push(`/admin/students/${matricule}/reports/${report.id}`)}
                      className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-xl font-semibold hover:from-indigo-700 hover:to-blue-700 transition-all hover:scale-[1.02]"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                        <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                      </svg>
                      Visualiser le bulletin
                    </button>
                    <button
                      onClick={() => handleDownloadPDF(report)}
                      className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-semibold hover:from-green-700 hover:to-emerald-700 transition-all hover:scale-[1.02]"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                      Télécharger le bulletin
                    </button>
                  </div>
                </div>
              ))}

              {reportCards.length === 0 && (
                <div className="col-span-full text-center py-16">
                  <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-12 h-12 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 2a2 2 0 00-2 2v8a2 2 0 002 2h6a2 2 0 002-2V6.414A2 2 0 0016.414 5L14 2.586A2 2 0 0012.586 2H9z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Aucun bulletin disponible</h3>
                  <p className="text-gray-600">Les bulletins seront publiés à la fin de chaque trimestre.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </AdminLayout>
    </ProtectedRoute>
  )
}
