'use client'

import { useState } from 'react'
import Link from 'next/link'
import AdminLayout from '@/components/admin/AdminLayout'
import { mockStudents } from '@/lib/mockData'

export default function AdminStudents() {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredStudents = mockStudents.filter(student => 
    student.matricule.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.class.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <AdminLayout>
      <div className="p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Gestion des élèves</h1>
            <p className="text-textGray">Liste complète des élèves inscrits</p>
          </div>
          <Link href="/admin/students/new" className="btn-primary">
            ➕ Ajouter un élève
          </Link>
        </div>

        {/* Search Bar */}
        <div className="card mb-6">
          <div className="flex gap-4">
            <input
              type="text"
              placeholder="Rechercher par matricule, nom, prénom ou classe..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field flex-1"
            />
            <button className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300">
              🔍 Rechercher
            </button>
          </div>
        </div>

        {/* Students Table */}
        <div className="card">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Matricule</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nom complet</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Classe</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Année scolaire</th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredStudents.length > 0 ? (
                  filteredStudents.map((student) => (
                    <tr key={student.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-primary">{student.matricule}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">
                        {student.firstName} {student.lastName}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700">{student.class}</td>
                      <td className="px-6 py-4 text-sm text-gray-700">{student.schoolYear}</td>
                      <td className="px-6 py-4 text-sm text-center">
                        <div className="flex justify-center gap-2">
                          <Link
                            href={`/student/${student.matricule}`}
                            className="px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
                            target="_blank"
                          >
                            👁️ Voir
                          </Link>
                          <Link
                            href={`/admin/students/${student.id}/edit`}
                            className="px-3 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200"
                          >
                            ✏️ Modifier
                          </Link>
                          <button
                            className="px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200"
                            onClick={() => {
                              if (confirm(`Êtes-vous sûr de vouloir supprimer ${student.firstName} ${student.lastName} ?`)) {
                                alert('Fonction de suppression à implémenter avec la vraie base de données')
                              }
                            }}
                          >
                            🗑️ Supprimer
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                      Aucun élève trouvé
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-6 text-sm text-textGray">
          Total: <strong>{filteredStudents.length}</strong> élève(s) trouvé(s)
        </div>
      </div>
    </AdminLayout>
  )
}
