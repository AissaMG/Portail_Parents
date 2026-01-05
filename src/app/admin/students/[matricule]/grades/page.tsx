'use client'

import { useRouter, useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import AdminLayout from '@/components/admin/AdminLayout'
import ProtectedRoute from '@/components/admin/ProtectedRoute'
import { getStudentByMatricule, getGradesByStudent, calculateAverage, mockStudents } from '@/lib/mockData'
import { getAuthUser, isParent } from '@/lib/auth'

export default function GradesPage() {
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

  const grades = getGradesByStudent(student.id)
  const generalAverage = calculateAverage(grades)

  // Group by trimester and subject
  const gradesByTrimester = grades.reduce((acc: any, grade) => {
    if (!acc[grade.trimester]) {
      acc[grade.trimester] = {}
    }
    if (!acc[grade.trimester][grade.subject]) {
      acc[grade.trimester][grade.subject] = []
    }
    acc[grade.trimester][grade.subject].push(grade)
    return acc
  }, {})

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
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                    <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">Notes & Évaluations</h1>
                  <p className="text-gray-600">{student.firstName} {student.lastName} - {student.class}</p>
                </div>
              </div>

              {/* General Average Card */}
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl shadow-xl p-8 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-100 text-sm mb-2">Moyenne générale</p>
                    <div className="text-6xl font-bold">{generalAverage.toFixed(2)}<span className="text-3xl text-blue-200">/20</span></div>
                  </div>
                  <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Grades by Trimester */}
            <div className="space-y-8">
              {Object.keys(gradesByTrimester).map((trimester) => (
                <div key={trimester} className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden">
                  <div className="bg-gradient-to-r from-gray-50 to-blue-50 p-6 border-b border-gray-100">
                    <h2 className="text-2xl font-bold text-gray-900">{trimester}</h2>
                  </div>
                  <div className="p-6">
                    <div className="space-y-4">
                      {Object.keys(gradesByTrimester[trimester]).map((subject) => {
                        const subjectGrades = gradesByTrimester[trimester][subject]
                        const subjectAverage = calculateAverage(subjectGrades)

                        return (
                          <div key={subject} className="border-l-4 border-blue-500 pl-6 py-4 bg-gray-50 rounded-r-2xl">
                            <div className="flex items-center justify-between mb-3">
                              <h3 className="text-lg font-bold text-gray-900">{subject}</h3>
                              <div className={`text-3xl font-bold ${
                                subjectAverage >= 16 ? 'text-green-600' :
                                subjectAverage >= 14 ? 'text-blue-600' :
                                subjectAverage >= 10 ? 'text-amber-600' : 'text-red-600'
                              }`}>
                                {subjectAverage.toFixed(2)}
                                <span className="text-lg text-gray-400">/20</span>
                              </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                              {subjectGrades.map((grade, idx) => (
                                <div key={idx} className="bg-white rounded-xl p-4 border border-gray-200">
                                  <div className="flex items-center justify-between mb-2">
                                    <span className="text-sm text-gray-600">Coefficient {grade.coefficient}</span>
                                    <span className={`text-2xl font-bold ${
                                      grade.grade >= 16 ? 'text-green-600' :
                                      grade.grade >= 14 ? 'text-blue-600' :
                                      grade.grade >= 10 ? 'text-amber-600' : 'text-red-600'
                                    }`}>
                                      {grade.grade}
                                    </span>
                                  </div>
                                  {grade.comment && (
                                    <p className="text-xs text-gray-500 italic">{grade.comment}</p>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>
              ))}

              {grades.length === 0 && (
                <div className="text-center py-16 bg-white rounded-3xl shadow-lg border border-gray-100">
                  <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-12 h-12 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                      <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Aucune note enregistrée</h3>
                  <p className="text-gray-600">Les notes apparaîtront ici.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </AdminLayout>
    </ProtectedRoute>
  )
}
