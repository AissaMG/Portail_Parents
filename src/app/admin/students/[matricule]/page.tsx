'use client'

import { useRouter, useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import AdminLayout from '@/components/admin/AdminLayout'
import ProtectedRoute from '@/components/admin/ProtectedRoute'
import { getStudentByMatricule, getGradesByStudent, getReportCardsByStudent, getHomeworksForStudent, getAnnouncementsForStudent, getBehaviorsByStudent, getAttendancesByStudent, getPaymentsByStudent, calculateAverage, mockStudents } from '@/lib/mockData'
import { getAuthUser, isParent, isAdmin } from '@/lib/auth'

export default function AdminStudentView() {
  const router = useRouter()
  const params = useParams()
  const { matricule } = params
  const [student, setStudent] = useState<typeof mockStudents[0] | null>(null)
  const authUser = getAuthUser()
  const isParentUser = isParent()
  const isAdminUser = isAdmin()

  useEffect(() => {
    const studentData = getStudentByMatricule(matricule as string)
    if (!studentData) {
      router.push('/login')
      return
    }
    setStudent(studentData)

    // For parents, check if they're viewing their own student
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
  const reportCards = getReportCardsByStudent(student.id)
  const behaviors = getBehaviorsByStudent(student.id)
  const attendances = getAttendancesByStudent(student.id)
  const homeworks = getHomeworksForStudent(student.id)
  const announcements = getAnnouncementsForStudent(student.id)
  const generalAverage = calculateAverage(grades)

  // Calculate statistics
  const presentCount = attendances.filter(a => a.status === 'PRESENT').length
  const absentCount = attendances.filter(a => a.status === 'ABSENT').length
  const lateCount = attendances.filter(a => a.status === 'LATE').length
  const attendanceRate = attendances.length > 0 ? (presentCount / attendances.length * 100).toFixed(1) : '0'

  const goodBehaviors = behaviors.filter(b => b.category === 'RAS' || b.category === 'BON').length
  const warningBehaviors = behaviors.filter(b => b.category === 'AVERTISSEMENT').length

  // Group grades by subject
  const gradesBySubject = grades.reduce((acc: any, grade) => {
    if (!acc[grade.subject]) {
      acc[grade.subject] = []
    }
    acc[grade.subject].push(grade)
    return acc
  }, {})

  const recentGrades = grades.slice(0, 5)

  return (
    <ProtectedRoute allowedRoles={['admin', 'parent']}>
      <AdminLayout>
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">

            {/* Hero Header */}
            <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-3xl shadow-2xl mb-8 p-8">
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-400/10 rounded-full blur-3xl"></div>

              <div className="relative">
                <div className="flex items-center gap-6 mb-6">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white/20 backdrop-blur-xl rounded-full flex items-center justify-center border-4 border-white/40 shadow-xl">
                    <span className="text-3xl sm:text-4xl font-bold text-white">
                      {student.firstName[0]}{student.lastName[0]}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h1 className="text-3xl sm:text-4xl font-bold text-white">
                        {student.firstName} {student.lastName}
                      </h1>
                      <span className="px-3 py-1 bg-yellow-400/30 backdrop-blur-sm border border-yellow-300/50 rounded-full text-yellow-100 text-xs font-semibold">
                        {student.class}
                      </span>
                    </div>
                    <p className="text-white/80 text-sm sm:text-base">{student.schoolYear}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 text-center">
                    <div className="text-3xl font-bold text-white mb-1">{generalAverage.toFixed(1)}</div>
                    <div className="text-white/70 text-xs font-medium">Moyenne générale</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 text-center">
                    <div className="text-3xl font-bold text-white mb-1">{attendanceRate}%</div>
                    <div className="text-white/70 text-xs font-medium">Assiduité</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 text-center">
                    <div className="text-3xl font-bold text-white mb-1">{grades.length}</div>
                    <div className="text-white/70 text-xs font-medium">Notes</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 text-center">
                    <div className="text-3xl font-bold text-white mb-1">{homeworks.length}</div>
                    <div className="text-white/70 text-xs font-medium">Devoirs</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">

              {/* Left Column - Notes récentes */}
              <div className="lg:col-span-2 space-y-6">

                {/* Recent Grades Widget */}
                <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                          <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
                        </svg>
                      </div>
                      Notes récentes
                    </h2>
                    <button
                      onClick={() => router.push(`/admin/students/${matricule}/grades`)}
                      className="text-blue-600 hover:text-blue-700 font-semibold text-sm flex items-center gap-2 transition-colors"
                    >
                      Voir tout
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>

                  <div className="space-y-3">
                    {recentGrades.map((grade, idx) => (
                      <div key={idx} className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-blue-50/30 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="flex-1">
                          <div className="font-semibold text-gray-800">{grade.subject}</div>
                          <div className="text-sm text-gray-500">{grade.trimester} • Coef. {grade.coefficient}</div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className={`text-3xl font-bold ${
                            grade.grade >= 16 ? 'text-green-600' :
                            grade.grade >= 14 ? 'text-blue-600' :
                            grade.grade >= 10 ? 'text-amber-600' : 'text-red-600'
                          }`}>
                            {grade.grade}
                            <span className="text-lg text-gray-400">/20</span>
                          </div>
                        </div>
                      </div>
                    ))}
                    {recentGrades.length === 0 && (
                      <div className="text-center py-8 text-gray-400">
                        <svg className="w-16 h-16 mx-auto mb-3 text-gray-300" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                          <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
                        </svg>
                        <p className="font-medium">Aucune note enregistrée</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Devoirs Widget */}
                <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
                        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M4 3a1 1 0 00-1 1v12a1 1 0 001.555.832l3.889-2.333 3.889 2.333A1 1 0 0013 16V4a1 1 0 00-1-1H4z"/>
                        </svg>
                      </div>
                      Devoirs à venir
                    </h2>
                    <button
                      onClick={() => router.push(`/admin/students/${matricule}/homework`)}
                      className="text-purple-600 hover:text-purple-700 font-semibold text-sm flex items-center gap-2 transition-colors"
                    >
                      Voir tout
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>

                  <div className="space-y-3">
                    {homeworks.slice(0, 4).map((hw, idx) => (
                      <div key={idx} className="flex items-start gap-4 p-4 bg-gradient-to-r from-purple-50/50 to-pink-50/30 rounded-2xl border border-purple-100 hover:shadow-md transition-shadow">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl flex items-center justify-center flex-shrink-0">
                          <span className="text-white font-bold text-sm">{hw.subject.substring(0, 2)}</span>
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold text-gray-800 mb-1">{hw.title}</div>
                          <div className="text-sm text-gray-600 mb-2">{hw.subject}</div>
                          <div className="flex items-center gap-2 text-xs text-gray-500">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                            </svg>
                            {hw.dueDate}
                          </div>
                        </div>
                      </div>
                    ))}
                    {homeworks.length === 0 && (
                      <div className="text-center py-8 text-gray-400">
                        <svg className="w-16 h-16 mx-auto mb-3 text-gray-300" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M4 3a1 1 0 00-1 1v12a1 1 0 001.555.832l3.889-2.333 3.889 2.333A1 1 0 0013 16V4a1 1 0 00-1-1H4z"/>
                        </svg>
                        <p className="font-medium">Aucun devoir à venir</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column - Quick Actions & Announcements */}
              <div className="space-y-6">

                {/* Quick Actions */}
                <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-6">
                  <h2 className="text-xl font-bold text-gray-800 mb-4">Accès rapide</h2>
                  <div className="space-y-3">
                    <button
                      onClick={() => router.push(`/admin/students/${matricule}/reports`)}
                      className="w-full flex items-center gap-4 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl border border-blue-100 hover:shadow-md hover:scale-[1.02] transition-all"
                    >
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center flex-shrink-0">
                        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9 2a2 2 0 00-2 2v8a2 2 0 002 2h6a2 2 0 002-2V6.414A2 2 0 0016.414 5L14 2.586A2 2 0 0012.586 2H9z" />
                        </svg>
                      </div>
                      <div className="flex-1 text-left">
                        <div className="font-semibold text-gray-800">Bulletins</div>
                        <div className="text-xs text-gray-500">{reportCards.length} disponibles</div>
                      </div>
                      <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                    </button>

                    <button
                      onClick={() => router.push(`/admin/students/${matricule}/attendance`)}
                      className="w-full flex items-center gap-4 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl border border-green-100 hover:shadow-md hover:scale-[1.02] transition-all"
                    >
                      <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0">
                        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div className="flex-1 text-left">
                        <div className="font-semibold text-gray-800">Présence</div>
                        <div className="text-xs text-gray-500">{absentCount} absences</div>
                      </div>
                      <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                    </button>

                    <button
                      onClick={() => router.push(`/admin/students/${matricule}/behavior`)}
                      className="w-full flex items-center gap-4 p-4 bg-gradient-to-r from-rose-50 to-pink-50 rounded-2xl border border-rose-100 hover:shadow-md hover:scale-[1.02] transition-all"
                    >
                      <div className="w-12 h-12 bg-gradient-to-br from-rose-500 to-pink-600 rounded-xl flex items-center justify-center flex-shrink-0">
                        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <div className="flex-1 text-left">
                        <div className="font-semibold text-gray-800">Comportement</div>
                        <div className="text-xs text-gray-500">{goodBehaviors} bon{goodBehaviors > 1 ? 's' : ''}</div>
                      </div>
                      <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                    </button>

                    <button
                      onClick={() => router.push(`/admin/students/${matricule}/finance`)}
                      className="w-full flex items-center gap-4 p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl border border-amber-100 hover:shadow-md hover:scale-[1.02] transition-all"
                    >
                      <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-600 rounded-xl flex items-center justify-center flex-shrink-0">
                        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z"/>
                          <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd"/>
                        </svg>
                      </div>
                      <div className="flex-1 text-left">
                        <div className="font-semibold text-gray-800">Finances</div>
                        <div className="text-xs text-gray-500">Paiements</div>
                      </div>
                      <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Announcements */}
                <div className="bg-white rounded-3xl shadow-lg border border-gray-100 p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                      <svg className="w-5 h-5 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 5a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2 2H8l-4 3v-3H4a2 2 0 01-2-2V5z"/>
                      </svg>
                      Annonces
                    </h2>
                    <button
                      onClick={() => router.push(`/admin/students/${matricule}/announcements`)}
                      className="text-indigo-600 hover:text-indigo-700 text-sm font-semibold"
                    >
                      Tout voir
                    </button>
                  </div>
                  <div className="space-y-3">
                    {announcements.slice(0, 3).map((announcement, idx) => (
                      <div key={idx} className="p-4 bg-gradient-to-r from-indigo-50/50 to-blue-50/30 rounded-2xl border border-indigo-100">
                        <div className="font-semibold text-gray-800 text-sm mb-1">{announcement.title}</div>
                        <div className="text-xs text-gray-600 line-clamp-2">{announcement.content}</div>
                        <div className="text-xs text-gray-400 mt-2">{announcement.date}</div>
                      </div>
                    ))}
                    {announcements.length === 0 && (
                      <div className="text-center py-6 text-gray-400">
                        <p className="text-sm">Aucune annonce</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AdminLayout>
    </ProtectedRoute>
  )
}
