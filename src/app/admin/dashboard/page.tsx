'use client'

import { useState, useMemo } from 'react'
import AdminLayout from '@/components/admin/AdminLayout'
import ProtectedRoute from '@/components/admin/ProtectedRoute'
import { mockStudents, mockGrades, mockReportCards, mockAnnouncements, mockHomeworks, mockAttendances, mockBehaviors } from '@/lib/mockData'

export default function AdminDashboard() {
  const [searchQuery, setSearchQuery] = useState('')
  const totalStudents = mockStudents.length
  const totalGrades = mockGrades.length
  const totalReports = mockReportCards.length
  
  // Calculate average of all students
  const allGrades = mockGrades.map(g => g.grade)
  const globalAverage = allGrades.length > 0 
    ? (allGrades.reduce((a, b) => a + b, 0) / allGrades.length).toFixed(2)
    : 0

  const stats = [
    { icon: '👥', label: 'Élèves', value: totalStudents, color: 'bg-blue-500' },
    { icon: '📝', label: 'Notes', value: totalGrades, color: 'bg-green-500' },
    { icon: '📄', label: 'Bulletins', value: totalReports, color: 'bg-purple-500' },
    { icon: '📊', label: 'Moyenne générale', value: globalAverage, color: 'bg-orange-500' },
  ]

  // Filtrer les élèves selon la recherche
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
    <ProtectedRoute>
      <AdminLayout>
      <div className="p-8 bg-gray-50 min-h-screen">
        {/* Header avec gradient */}
        <div className="mb-8 bg-gradient-to-r from-blue-600 to-blue-500 rounded-3xl shadow-xl p-8 text-white">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
              </svg>
            </div>
            <div className="flex-1">
              <h1 className="text-3xl sm:text-4xl font-bold mb-2">Dashboard Administrateur</h1>
              <p className="text-white/90">Vue d'ensemble et statistiques de l'école</p>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
          {stats.map((stat, index) => {
            const colors = [
              { from: 'from-blue-500', to: 'to-blue-600', bg: 'bg-blue-50' },
              { from: 'from-green-500', to: 'to-green-600', bg: 'bg-green-50' },
              { from: 'from-purple-500', to: 'to-purple-600', bg: 'bg-purple-50' },
              { from: 'from-orange-500', to: 'to-orange-600', bg: 'bg-orange-50' }
            ];
            const color = colors[index];
            
            return (
              <div key={index} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all p-4 sm:p-6 group hover:scale-105">
                <div className="flex flex-col sm:flex-row items-start justify-between mb-3 sm:mb-4">
                  <div className={`w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-r ${color.from} ${color.to} rounded-xl flex items-center justify-center text-white text-xl sm:text-2xl shadow-md group-hover:scale-110 transition-transform mb-2 sm:mb-0`}>
                    {stat.icon}
                  </div>
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-medium text-gray-500 mb-1">{stat.label}</p>
                  <p className="text-2xl sm:text-4xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Recent Students */}
        <div className="bg-white rounded-3xl shadow-lg mb-8 overflow-hidden">
          <div className="p-6 bg-gradient-to-r from-gray-50 to-white border-b border-gray-200">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Liste des élèves</h2>
                  <p className="text-sm text-gray-500">{filteredStudents.length} élève(s)</p>
                </div>
              </div>

              {/* Barre de recherche */}
              <div className="relative w-full sm:w-80">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                  </svg>
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition text-sm"
                  placeholder="Rechercher par nom, matricule, classe..."
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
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
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Matricule</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Nom</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Prénom</th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Classe</th>
                  <th className="px-6 py-4 text-right text-xs font-bold text-gray-700 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {filteredStudents.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center">
                      <div className="text-gray-400">
                        <svg className="w-12 h-12 mx-auto mb-3" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                        </svg>
                        <p className="text-lg font-medium text-gray-600">Aucun élève trouvé</p>
                        <p className="text-sm text-gray-500 mt-1">Essayez avec un autre terme de recherche</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredStudents.map((student) => (
                  <tr key={student.id} className="hover:bg-blue-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-lg bg-blue-100 text-blue-800 text-sm font-semibold">
                        {student.matricule}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{student.lastName}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">{student.firstName}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-lg bg-purple-100 text-purple-800 text-sm font-medium">
                        {student.class}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-blue-600 hover:text-blue-800 font-medium text-sm">
                        Voir →
                      </button>
                    </td>
                  </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Widgets Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Annonces récentes */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">Annonces récentes</h3>
              <a href="/admin/announcements" className="text-sm text-blue-600 hover:text-blue-700 font-medium">Voir tout →</a>
            </div>
            <div className="space-y-3">
              {mockAnnouncements.slice(0, 3).map((a)=>{
                const tagCls = a.type === 'AVIS' ? 'bg-amber-100 text-amber-700' : a.type === 'EVENT' ? 'bg-indigo-100 text-indigo-700' : 'bg-blue-100 text-blue-700'
                return (
                  <div key={a.id} className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${tagCls}`}>{a.type}</span>
                      <span className="text-xs text-gray-500">{new Date(a.publishedAt).toLocaleDateString('fr-FR')}</span>
                    </div>
                    <p className="text-sm font-medium text-gray-900 line-clamp-2">{a.title}</p>
                  </div>
                )
              })}
              {mockAnnouncements.length === 0 && <p className="text-sm text-gray-500 text-center py-4">Aucune annonce</p>}
            </div>
          </div>

          {/* Devoirs à venir */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">Devoirs à venir</h3>
              <a href="/admin/homework" className="text-sm text-blue-600 hover:text-blue-700 font-medium">Voir tout →</a>
            </div>
            <div className="space-y-3">
              {mockHomeworks.filter(h => new Date(h.dueDate) >= new Date()).slice(0, 3).map((h)=>{
                const due = new Date(h.dueDate)
                const isOverdue = due.getTime() < new Date().setHours(0,0,0,0)
                return (
                  <div key={h.id} className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <span className="text-xs font-semibold text-gray-600">{h.class}</span>
                      <span className={`text-xs font-semibold ${isOverdue ? 'text-red-600':'text-blue-600'}`}>
                        {due.toLocaleDateString('fr-FR', { day:'2-digit', month:'short'})}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-gray-900">{h.subject}</p>
                    <p className="text-xs text-gray-600 line-clamp-1">{h.title}</p>
                  </div>
                )
              })}
              {mockHomeworks.length === 0 && <p className="text-sm text-gray-500 text-center py-4">Aucun devoir</p>}
            </div>
          </div>

          {/* Stats présence du jour */}
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900">Présence du jour</h3>
              <a href="/admin/attendance" className="text-sm text-blue-600 hover:text-blue-700 font-medium">Voir tout →</a>
            </div>
            <div className="space-y-3">
              {(() => {
                const today = new Date().toISOString().split('T')[0]
                const todayAttendances = mockAttendances.filter(a => a.date.split('T')[0] === today)
                const present = todayAttendances.filter(a => a.status === 'PRESENT').length
                const retard = todayAttendances.filter(a => a.status === 'RETARD').length
                const absent = todayAttendances.filter(a => a.status === 'ABSENT').length
                const total = mockStudents.length
                const tauxPresence = total > 0 ? ((present / total) * 100).toFixed(0) : '0'
                return (
                  <>
                    <div className="text-center py-4">
                      <div className="text-4xl font-bold text-green-600 mb-1">{tauxPresence}%</div>
                      <div className="text-sm text-gray-500">Taux de présence</div>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="p-3 bg-green-50 rounded-lg text-center">
                        <div className="text-2xl font-bold text-green-600">{present}</div>
                        <div className="text-xs text-gray-600">Présents</div>
                      </div>
                      <div className="p-3 bg-amber-50 rounded-lg text-center">
                        <div className="text-2xl font-bold text-amber-600">{retard}</div>
                        <div className="text-xs text-gray-600">Retards</div>
                      </div>
                      <div className="p-3 bg-red-50 rounded-lg text-center">
                        <div className="text-2xl font-bold text-red-600">{absent}</div>
                        <div className="text-xs text-gray-600">Absents</div>
                      </div>
                    </div>
                  </>
                )
              })()}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Actions rapides</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a href="/admin/students/new" className="group relative overflow-hidden bg-gradient-to-br from-green-500 to-green-600 rounded-3xl shadow-lg hover:shadow-2xl transition-all p-8 text-white hover:scale-105">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
              
              <div className="relative">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">Ajouter un élève</h3>
                <p className="text-white/90 text-sm">Créer un nouveau profil élève</p>
              </div>
            </a>
            
            <a href="/admin/grades" className="group relative overflow-hidden bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl shadow-lg hover:shadow-2xl transition-all p-8 text-white hover:scale-105">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
              
              <div className="relative">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">Saisir des notes</h3>
                <p className="text-white/90 text-sm">Ajouter ou modifier des notes</p>
              </div>
            </a>
            
            <a href="/admin/students" className="group relative overflow-hidden bg-gradient-to-br from-purple-500 to-purple-600 rounded-3xl shadow-lg hover:shadow-2xl transition-all p-8 text-white hover:scale-105">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
              
              <div className="relative">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">Gérer les élèves</h3>
                <p className="text-white/90 text-sm">Voir et modifier tous les élèves</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </AdminLayout>
    </ProtectedRoute>
  )
}
