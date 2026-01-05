'use client'

import { useRouter, useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import AdminLayout from '@/components/admin/AdminLayout'
import ProtectedRoute from '@/components/admin/ProtectedRoute'
import { getStudentByMatricule, getGradesByStudent, calculateAverage, mockStudents } from '@/lib/mockData'
import { getAuthUser, isParent } from '@/lib/auth'

export default function ProgressPage() {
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

  // Group by trimester
  const gradesByTrimester = grades.reduce((acc: any, grade) => {
    if (!acc[grade.trimester]) {
      acc[grade.trimester] = []
    }
    acc[grade.trimester].push(grade)
    return acc
  }, {})

  const trimesterAverages = Object.keys(gradesByTrimester).map(trimester => ({
    trimester,
    average: calculateAverage(gradesByTrimester[trimester])
  }))

  // Group by subject for subject-wise progress
  const gradesBySubject = grades.reduce((acc: any, grade) => {
    if (!acc[grade.subject]) {
      acc[grade.subject] = []
    }
    acc[grade.subject].push(grade)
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
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-green-600 rounded-2xl flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                  </svg>
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">Progression & Évolution</h1>
                  <p className="text-gray-600">{student.firstName} {student.lastName} - {student.class}</p>
                </div>
              </div>
            </div>

            {/* Trimester Progress */}
            <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-6 mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Évolution par trimestre</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {trimesterAverages.map((item, idx) => (
                  <div key={idx} className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
                    <div className="text-center">
                      <h3 className="text-lg font-semibold text-gray-700 mb-3">{item.trimester}</h3>
                      <div className={`text-5xl font-bold mb-2 ${
                        item.average >= 16 ? 'text-green-600' :
                        item.average >= 14 ? 'text-blue-600' :
                        item.average >= 10 ? 'text-amber-600' : 'text-red-600'
                      }`}>
                        {item.average.toFixed(2)}
                      </div>
                      <p className="text-sm text-gray-600">Moyenne</p>
                      {idx > 0 && (
                        <div className={`mt-3 flex items-center justify-center gap-1 text-sm font-semibold ${
                          item.average > trimesterAverages[idx - 1].average ? 'text-green-600' :
                          item.average < trimesterAverages[idx - 1].average ? 'text-red-600' : 'text-gray-600'
                        }`}>
                          {item.average > trimesterAverages[idx - 1].average ? (
                            <>
                              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                              </svg>
                              +{(item.average - trimesterAverages[idx - 1].average).toFixed(2)}
                            </>
                          ) : item.average < trimesterAverages[idx - 1].average ? (
                            <>
                              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                              {(item.average - trimesterAverages[idx - 1].average).toFixed(2)}
                            </>
                          ) : (
                            'Stable'
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {trimesterAverages.length === 0 && (
                  <div className="col-span-full text-center py-8 text-gray-400">
                    <p>Aucune donnée disponible</p>
                  </div>
                )}
              </div>
            </div>

            {/* Subject-wise Progress */}
            <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Progression par matière</h2>
              <div className="space-y-4">
                {Object.keys(gradesBySubject).map((subject) => {
                  const subjectGrades = gradesBySubject[subject]
                  const average = calculateAverage(subjectGrades)
                  const maxGrade = Math.max(...subjectGrades.map((g: any) => g.grade))
                  const minGrade = Math.min(...subjectGrades.map((g: any) => g.grade))

                  return (
                    <div key={subject} className="bg-gray-50 rounded-2xl p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-bold text-gray-900">{subject}</h3>
                        <div className={`text-3xl font-bold ${
                          average >= 16 ? 'text-green-600' :
                          average >= 14 ? 'text-blue-600' :
                          average >= 10 ? 'text-amber-600' : 'text-red-600'
                        }`}>
                          {average.toFixed(2)}
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-center">
                        <div>
                          <p className="text-sm text-gray-600 mb-1">Meilleure note</p>
                          <p className="text-2xl font-bold text-green-600">{maxGrade}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 mb-1">Moyenne</p>
                          <p className="text-2xl font-bold text-blue-600">{average.toFixed(2)}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 mb-1">Note minimale</p>
                          <p className="text-2xl font-bold text-red-600">{minGrade}</p>
                        </div>
                      </div>
                    </div>
                  )
                })}

                {Object.keys(gradesBySubject).length === 0 && (
                  <div className="text-center py-16">
                    <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-12 h-12 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Aucune donnée de progression</h3>
                    <p className="text-gray-600">Les graphiques de progression apparaîtront ici.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </AdminLayout>
    </ProtectedRoute>
  )
}
