'use client'

import { useState } from 'react'
import AdminLayout from '@/components/admin/AdminLayout'
import ProtectedRoute from '@/components/admin/ProtectedRoute'
import { mockStudents, mockGrades, mockReportCards, mockAnnouncements, mockHomeworks, mockAttendances, getStudentByMatricule, getGradesByStudent } from '@/lib/mockData'
import { getAuthUser, isAdmin, isParent } from '@/lib/auth'

export default function AdminDashboard() {
  const [searchQuery, setSearchQuery] = useState('')
  const authUser = getAuthUser()
  const isAdminUser = isAdmin()
  const isParentUser = isParent()

  // Pour les parents, récupérer les données de leur enfant
  const studentData = isParentUser && authUser?.matricule
    ? getStudentByMatricule(authUser.matricule)
    : null

  const studentGrades = studentData
    ? getGradesByStudent(studentData.id)
    : []

  // Stats pour admin
  const totalStudents = mockStudents.length
  const totalGrades = mockGrades.length
  const totalReports = mockReportCards.length

  // Calculate average
  const allGrades = isAdminUser
    ? mockGrades.map(g => g.grade)
    : studentGrades.map(g => g.grade)
  const globalAverage = allGrades.length > 0
    ? (allGrades.reduce((a, b) => a + b, 0) / allGrades.length).toFixed(2)
    : '0'

  // Stats cards adaptés au rôle
  const adminStats = [
    { icon: '👥', label: 'Élèves', value: totalStudents, color: { from: 'from-blue-500', to: 'to-blue-600', bg: 'bg-blue-50', icon: 'text-blue-600' }},
    { icon: '📝', label: 'Notes enregistrées', value: totalGrades, color: { from: 'from-green-500', to: 'to-green-600', bg: 'bg-green-50', icon: 'text-green-600' }},
    { icon: '📄', label: 'Bulletins', value: totalReports, color: { from: 'from-purple-500', to: 'to-purple-600', bg: 'bg-purple-50', icon: 'text-purple-600' }},
    { icon: '📊', label: 'Moyenne générale', value: globalAverage, color: { from: 'from-orange-500', to: 'to-orange-600', bg: 'bg-orange-50', icon: 'text-orange-600' }},
  ]

  const parentStats = [
    { icon: '📚', label: 'Notes au total', value: studentGrades.length, color: { from: 'from-blue-500', to: 'to-blue-600', bg: 'bg-blue-50', icon: 'text-blue-600' }},
    { icon: '📊', label: 'Moyenne générale', value: globalAverage, color: { from: 'from-green-500', to: 'to-green-600', bg: 'bg-green-50', icon: 'text-green-600' }},
    { icon: '📝', label: 'Devoirs à faire', value: mockHomeworks.filter(h => new Date(h.dueDate) >= new Date()).length, color: { from: 'from-purple-500', to: 'to-purple-600', bg: 'bg-purple-50', icon: 'text-purple-600' }},
    { icon: '📅', label: 'Présence ce mois', value: '95%', color: { from: 'from-teal-500', to: 'to-teal-600', bg: 'bg-teal-50', icon: 'text-teal-600' }},
  ]

  const stats = isAdminUser ? adminStats : parentStats

  // Filtrer les élèves selon la recherche (admin seulement)
  const filteredStudents = mockStudents.filter(student => {
    const query = searchQuery.toLowerCase()
    return (
      student.firstName.toLowerCase().includes(query) ||
      student.lastName.toLowerCase().includes(query) ||
      student.matricule.toLowerCase().includes(query) ||
      student.class.toLowerCase().includes(query)
    )
  })

  return (
    <ProtectedRoute allowedRoles={['admin', 'parent']}>
      <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-indigo-50/30">
        {/* Header moderne avec gradient */}
        <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 shadow-2xl">
          {/* Formes décoratives */}
          <div className="absolute inset-0 overflow-hidden opacity-20">
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-white rounded-full blur-3xl"></div>
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-400 rounded-full blur-3xl"></div>
          </div>

          <div className="relative px-6 sm:px-8 py-8 sm:py-12">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-center gap-4 sm:gap-6">
                {/* Icône avec glassmorphism */}
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white/20 backdrop-blur-lg rounded-3xl flex items-center justify-center border border-white/30 shadow-2xl">
                  <svg className="w-8 h-8 sm:w-10 sm:h-10 text-white drop-shadow-lg" fill="currentColor" viewBox="0 0 20 20">
                    {isAdminUser ? (
                      <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                    ) : (
                      <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
                    )}
                  </svg>
                </div>

                {/* Texte */}
                <div className="flex-1">
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-2 tracking-tight">
                    {isAdminUser ? 'Tableau de bord' : `Bienvenue ${studentData?.firstName || ''} !`}
                  </h1>
                  <p className="text-white/90 text-base sm:text-lg font-medium">
                    {isAdminUser
                      ? 'Vue d\'ensemble et gestion de l\'établissement'
                      : `Classe ${studentData?.class || ''} - Matricule ${authUser?.matricule || ''}`
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-8">
          {/* Stats Cards modernes */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl sm:rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 p-4 sm:p-6 hover:-translate-y-2 border border-gray-100"
              >
                <div className="flex flex-col h-full">
                  {/* Icône avec fond gradient */}
                  <div className={`w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br ${stat.color.from} ${stat.color.to} rounded-2xl flex items-center justify-center text-2xl sm:text-3xl shadow-lg group-hover:scale-110 transition-transform duration-300 mb-4`}>
                    {stat.icon}
                  </div>

                  {/* Label et valeur */}
                  <div className="flex-1">
                    <p className="text-xs sm:text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">
                      {stat.label}
                    </p>
                    <p className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900">
                      {stat.value}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Section adaptée au rôle */}
          {isAdminUser ? (
            <>
              {/* Liste des élèves pour admin */}
              <div className="bg-white rounded-3xl shadow-xl mb-8 overflow-hidden border border-gray-100">
                <div className="bg-gradient-to-r from-gray-50 via-white to-gray-50 border-b-2 border-gray-100 p-6">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-2xl flex items-center justify-center shadow-lg">
                        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                        </svg>
                      </div>
                      <div>
                        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Liste des élèves</h2>
                        <p className="text-sm text-gray-600 font-medium">{filteredStudents.length} élève(s) inscrit(s)</p>
                      </div>
                    </div>

                    {/* Barre de recherche moderne */}
                    <div className="relative w-full sm:w-96">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm font-medium bg-gray-50 focus:bg-white"
                        placeholder="Rechercher par nom, matricule..."
                      />
                      {searchQuery && (
                        <button
                          onClick={() => setSearchQuery('')}
                          className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                        >
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                          </svg>
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="min-w-full">
                    <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                      <tr>
                        <th className="px-6 py-4 text-left text-xs font-black text-gray-700 uppercase tracking-wider">Matricule</th>
                        <th className="px-6 py-4 text-left text-xs font-black text-gray-700 uppercase tracking-wider">Nom</th>
                        <th className="px-6 py-4 text-left text-xs font-black text-gray-700 uppercase tracking-wider">Prénom</th>
                        <th className="px-6 py-4 text-left text-xs font-black text-gray-700 uppercase tracking-wider">Classe</th>
                        <th className="px-6 py-4 text-right text-xs font-black text-gray-700 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 bg-white">
                      {filteredStudents.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="px-6 py-16 text-center">
                            <div className="text-gray-400">
                              <svg className="w-16 h-16 mx-auto mb-4 text-gray-300" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                              </svg>
                              <p className="text-xl font-bold text-gray-600 mb-1">Aucun élève trouvé</p>
                              <p className="text-sm text-gray-500">Essayez avec un autre terme de recherche</p>
                            </div>
                          </td>
                        </tr>
                      ) : (
                        filteredStudents.map((student) => (
                        <tr key={student.id} className="hover:bg-blue-50/50 transition-colors group">
                          <td className="px-6 py-5">
                            <span className="inline-flex items-center px-3 py-1.5 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-sm font-bold shadow-md">
                              {student.matricule}
                            </span>
                          </td>
                          <td className="px-6 py-5 text-sm font-bold text-gray-900">{student.lastName}</td>
                          <td className="px-6 py-5 text-sm font-semibold text-gray-700">{student.firstName}</td>
                          <td className="px-6 py-5">
                            <span className="inline-flex items-center px-3 py-1.5 rounded-xl bg-purple-100 text-purple-800 text-sm font-bold">
                              {student.class}
                            </span>
                          </td>
                          <td className="px-6 py-5 text-right">
                            <button className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-lg transition-all transform group-hover:scale-105 shadow-md hover:shadow-lg">
                              <span>Voir le profil</span>
                              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                              </svg>
                            </button>
                          </td>
                        </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Vue parent - Notes récentes de l'enfant */}
              <div className="bg-white rounded-3xl shadow-xl mb-8 overflow-hidden border border-gray-100">
                <div className="bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 border-b-2 border-gray-100 p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-lg">
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                        <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Notes récentes</h2>
                      <p className="text-sm text-gray-600 font-medium">{studentGrades.length} note(s) enregistrée(s)</p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {studentGrades.slice(0, 6).map((grade) => (
                      <div key={grade.id} className="p-4 bg-gradient-to-br from-gray-50 to-white rounded-2xl border-2 border-gray-100 hover:border-indigo-200 hover:shadow-lg transition-all">
                        <div className="flex items-start justify-between mb-3">
                          <span className="text-sm font-bold text-indigo-600 uppercase tracking-wide">{grade.subject}</span>
                          <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-bold">
                            T{grade.trimester}
                          </span>
                        </div>
                        <div className="text-4xl font-black text-gray-900 mb-2">{grade.grade}/20</div>
                        {grade.comment && (
                          <p className="text-xs text-gray-600 line-clamp-2 italic">{grade.comment}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Widgets Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Annonces récentes */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 hover:shadow-2xl transition-shadow">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center shadow-md">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 5a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2 2H8l-4 3v-3H4a2 2 0 01-2-2V5z"/>
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">Annonces</h3>
                </div>
                <a href="/admin/announcements" className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1">
                  Tout voir
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>
              <div className="space-y-3">
                {mockAnnouncements.slice(0, 3).map((a) => {
                  const tagCls = a.type === 'AVIS' ? 'bg-amber-100 text-amber-700' : a.type === 'EVENT' ? 'bg-indigo-100 text-indigo-700' : 'bg-blue-100 text-blue-700'
                  return (
                    <div key={a.id} className="p-4 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-100 hover:shadow-md transition-all">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${tagCls}`}>{a.type}</span>
                        <span className="text-xs text-gray-500 font-semibold">{new Date(a.publishedAt).toLocaleDateString('fr-FR')}</span>
                      </div>
                      <p className="text-sm font-bold text-gray-900 line-clamp-2">{a.title}</p>
                    </div>
                  )
                })}
                {mockAnnouncements.length === 0 && <p className="text-sm text-gray-500 text-center py-6">Aucune annonce</p>}
              </div>
            </div>

            {/* Devoirs à venir */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 hover:shadow-2xl transition-shadow">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-xl flex items-center justify-center shadow-md">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M4 3a1 1 0 00-1 1v12a1 1 0 001.555.832l3.889-2.333 3.889 2.333A1 1 0 0013 16V4a1 1 0 00-1-1H4z"/>
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">Devoirs</h3>
                </div>
                <a href="/admin/homework" className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1">
                  Tout voir
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>
              <div className="space-y-3">
                {mockHomeworks.filter(h => new Date(h.dueDate) >= new Date()).slice(0, 3).map((h) => {
                  const due = new Date(h.dueDate)
                  const isOverdue = due.getTime() < new Date().setHours(0,0,0,0)
                  return (
                    <div key={h.id} className="p-4 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-100 hover:shadow-md transition-all">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-xs font-bold">{h.class}</span>
                        <span className={`text-xs font-bold ${isOverdue ? 'text-red-600':'text-blue-600'}`}>
                          {due.toLocaleDateString('fr-FR', { day:'2-digit', month:'short'})}
                        </span>
                      </div>
                      <p className="text-sm font-bold text-gray-900 mb-1">{h.subject}</p>
                      <p className="text-xs text-gray-600 line-clamp-1">{h.title}</p>
                    </div>
                  )
                })}
                {mockHomeworks.length === 0 && <p className="text-sm text-gray-500 text-center py-6">Aucun devoir</p>}
              </div>
            </div>

            {/* Stats présence */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 hover:shadow-2xl transition-shadow">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-teal-500 rounded-xl flex items-center justify-center shadow-md">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">Présence</h3>
                </div>
                <a href="/admin/attendance" className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1">
                  Tout voir
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>
              <div className="space-y-4">
                {(() => {
                  const today = new Date().toISOString().split('T')[0]
                  const todayAttendances = mockAttendances.filter(a => a.date.split('T')[0] === today)
                  const present = todayAttendances.filter(a => a.status === 'PRESENT').length
                  const retard = todayAttendances.filter(a => a.status === 'RETARD').length
                  const absent = todayAttendances.filter(a => a.status === 'ABSENT').length
                  const total = isAdminUser ? mockStudents.length : 1
                  const tauxPresence = total > 0 ? ((present / total) * 100).toFixed(0) : '0'
                  return (
                    <>
                      <div className="text-center py-4 bg-gradient-to-br from-green-50 to-teal-50 rounded-2xl border-2 border-green-100">
                        <div className="text-5xl font-black text-green-600 mb-1">{tauxPresence}%</div>
                        <div className="text-sm font-bold text-gray-600 uppercase tracking-wide">Taux de présence</div>
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        <div className="p-3 bg-gradient-to-br from-green-50 to-green-100 rounded-xl text-center border border-green-200">
                          <div className="text-2xl font-black text-green-600">{present}</div>
                          <div className="text-xs font-bold text-gray-600 mt-1">Présents</div>
                        </div>
                        <div className="p-3 bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl text-center border border-amber-200">
                          <div className="text-2xl font-black text-amber-600">{retard}</div>
                          <div className="text-xs font-bold text-gray-600 mt-1">Retards</div>
                        </div>
                        <div className="p-3 bg-gradient-to-br from-red-50 to-red-100 rounded-xl text-center border border-red-200">
                          <div className="text-2xl font-black text-red-600">{absent}</div>
                          <div className="text-xs font-bold text-gray-600 mt-1">Absents</div>
                        </div>
                      </div>
                    </>
                  )
                })()}
              </div>
            </div>
          </div>

          {/* Quick Actions (admin seulement) */}
          {isAdminUser && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center shadow-md">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                  </svg>
                </div>
                Actions rapides
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <a href="/admin/students/new" className="group relative overflow-hidden bg-gradient-to-br from-green-500 via-green-600 to-emerald-600 rounded-3xl shadow-xl hover:shadow-2xl transition-all p-8 text-white hover:-translate-y-2">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20 group-hover:scale-150 transition-transform duration-500"></div>
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full -ml-16 -mb-16 group-hover:scale-150 transition-transform duration-500"></div>

                  <div className="relative">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-6 transition-all shadow-lg">
                      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold mb-2">Ajouter un élève</h3>
                    <p className="text-white/90 text-sm font-medium">Créer un nouveau profil élève</p>
                  </div>
                </a>

                <a href="/admin/grades" className="group relative overflow-hidden bg-gradient-to-br from-orange-500 via-orange-600 to-red-600 rounded-3xl shadow-xl hover:shadow-2xl transition-all p-8 text-white hover:-translate-y-2">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20 group-hover:scale-150 transition-transform duration-500"></div>
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full -ml-16 -mb-16 group-hover:scale-150 transition-transform duration-500"></div>

                  <div className="relative">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-6 transition-all shadow-lg">
                      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold mb-2">Saisir des notes</h3>
                    <p className="text-white/90 text-sm font-medium">Ajouter ou modifier des notes</p>
                  </div>
                </a>

                <a href="/admin/students" className="group relative overflow-hidden bg-gradient-to-br from-purple-500 via-purple-600 to-indigo-600 rounded-3xl shadow-xl hover:shadow-2xl transition-all p-8 text-white hover:-translate-y-2">
                  <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20 group-hover:scale-150 transition-transform duration-500"></div>
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full -ml-16 -mb-16 group-hover:scale-150 transition-transform duration-500"></div>

                  <div className="relative">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 group-hover:rotate-6 transition-all shadow-lg">
                      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold mb-2">Gérer les élèves</h3>
                    <p className="text-white/90 text-sm font-medium">Voir et modifier tous les élèves</p>
                  </div>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
    </ProtectedRoute>
  )
}
