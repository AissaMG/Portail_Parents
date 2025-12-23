'use client'

import AdminLayout from '@/components/admin/AdminLayout'
import ProtectedRoute from '@/components/admin/ProtectedRoute'
import { mockStudents, mockGrades, mockReportCards } from '@/lib/mockData'

export default function AdminDashboard() {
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

  return (
    <ProtectedRoute>
      <AdminLayout>
      <div className="p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-textGray">Vue d'ensemble de l'école</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="card hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-textGray mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`${stat.color} text-white text-2xl p-3 rounded-lg`}>
                  {stat.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Students */}
        <div className="card mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Élèves récents</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Matricule</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nom</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Prénom</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Classe</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {mockStudents.map((student) => (
                  <tr key={student.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{student.matricule}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">{student.lastName}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">{student.firstName}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">{student.class}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <a href="/admin/students/new" className="card hover:shadow-lg transition-shadow cursor-pointer group">
            <div className="text-center">
              <div className="text-4xl mb-3">➕</div>
              <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary">Ajouter un élève</h3>
              <p className="text-sm text-textGray mt-1">Créer un nouveau profil élève</p>
            </div>
          </a>
          
          <a href="/admin/grades" className="card hover:shadow-lg transition-shadow cursor-pointer group">
            <div className="text-center">
              <div className="text-4xl mb-3">📝</div>
              <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary">Saisir des notes</h3>
              <p className="text-sm text-textGray mt-1">Ajouter ou modifier des notes</p>
            </div>
          </a>
          
          <a href="/admin/students" className="card hover:shadow-lg transition-shadow cursor-pointer group">
            <div className="text-center">
              <div className="text-4xl mb-3">👥</div>
              <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary">Gérer les élèves</h3>
              <p className="text-sm text-textGray mt-1">Voir et modifier tous les élèves</p>
            </div>
          </a>
        </div>
      </div>
    </AdminLayout>
    </ProtectedRoute>
  )
}
