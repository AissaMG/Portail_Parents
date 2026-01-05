'use client'

import { useRouter, useParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import AdminLayout from '@/components/admin/AdminLayout'
import ProtectedRoute from '@/components/admin/ProtectedRoute'
import { getStudentByMatricule, getBehaviorsByStudent, mockStudents } from '@/lib/mockData'
import { getAuthUser, isParent } from '@/lib/auth'

export default function BehaviorPage() {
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

  const behaviors = getBehaviorsByStudent(student.id)
  const goodBehaviors = behaviors.filter(b => b.category === 'BON' || b.category === 'RAS').length
  const warnings = behaviors.filter(b => b.category === 'AVERTISSEMENT').length
  const sanctions = behaviors.filter(b => b.category === 'SANCTION').length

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
                <div className="w-16 h-16 bg-gradient-to-br from-rose-500 to-pink-600 rounded-2xl flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">Comportement & Discipline</h1>
                  <p className="text-gray-600">{student.firstName} {student.lastName} - {student.class}</p>
                </div>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-3xl shadow-lg p-6 text-white">
                <div className="flex items-center justify-between mb-2">
                  <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
                  </svg>
                </div>
                <div className="text-4xl font-bold mb-1">{goodBehaviors}</div>
                <div className="text-green-100 text-sm font-medium">Bon comportement</div>
              </div>

              <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-3xl shadow-lg p-6 text-white">
                <div className="flex items-center justify-between mb-2">
                  <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="text-4xl font-bold mb-1">{warnings}</div>
                <div className="text-amber-100 text-sm font-medium">Avertissements</div>
              </div>

              <div className="bg-gradient-to-br from-red-500 to-rose-600 rounded-3xl shadow-lg p-6 text-white">
                <div className="flex items-center justify-between mb-2">
                  <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M13.477 14.89A6 6 0 015.11 6.524l8.367 8.368zm1.414-1.414L6.524 5.11a6 6 0 018.367 8.367zM18 10a8 8 0 11-16 0 8 8 0 0116 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="text-4xl font-bold mb-1">{sanctions}</div>
                <div className="text-red-100 text-sm font-medium">Sanctions</div>
              </div>
            </div>

            {/* Behavior List */}
            <div className="bg-white rounded-3xl shadow-lg border border-gray-100">
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-2xl font-bold text-gray-900">Historique comportemental</h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {behaviors.map((behavior, idx) => (
                    <div key={idx} className={`p-6 rounded-2xl border-2 ${
                      behavior.category === 'BON' ? 'bg-green-50 border-green-200' :
                      behavior.category === 'RAS' ? 'bg-gray-50 border-gray-200' :
                      behavior.category === 'AVERTISSEMENT' ? 'bg-amber-50 border-amber-200' :
                      'bg-red-50 border-red-200'
                    }`}>
                      <div className="flex items-start gap-4">
                        <div className={`w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 ${
                          behavior.category === 'BON' ? 'bg-green-500 text-white' :
                          behavior.category === 'RAS' ? 'bg-gray-400 text-white' :
                          behavior.category === 'AVERTISSEMENT' ? 'bg-amber-500 text-white' :
                          'bg-red-500 text-white'
                        }`}>
                          <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 20 20">
                            {behavior.category === 'BON' ? (
                              <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
                            ) : behavior.category === 'RAS' ? (
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            ) : behavior.category === 'AVERTISSEMENT' ? (
                              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                            ) : (
                              <path fillRule="evenodd" d="M13.477 14.89A6 6 0 015.11 6.524l8.367 8.368zm1.414-1.414L6.524 5.11a6 6 0 018.367 8.367zM18 10a8 8 0 11-16 0 8 8 0 0116 0z" clipRule="evenodd" />
                            )}
                          </svg>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                              behavior.category === 'BON' ? 'bg-green-200 text-green-800' :
                              behavior.category === 'RAS' ? 'bg-gray-200 text-gray-800' :
                              behavior.category === 'AVERTISSEMENT' ? 'bg-amber-200 text-amber-800' :
                              'bg-red-200 text-red-800'
                            }`}>
                              {behavior.category}
                            </span>
                            <span className="text-sm text-gray-500">{behavior.date}</span>
                          </div>
                          <h3 className="font-semibold text-gray-900 mb-2">{behavior.title}</h3>
                          <p className="text-gray-700 mb-3">{behavior.description}</p>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                            </svg>
                            Par: {behavior.reporter}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  {behaviors.length === 0 && (
                    <div className="text-center py-16">
                      <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-12 h-12 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">Aucune remarque comportementale</h3>
                      <p className="text-gray-600">Excellent comportement!</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </AdminLayout>
    </ProtectedRoute>
  )
}
