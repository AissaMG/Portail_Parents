'use client'

import { useState } from 'react'
import Link from 'next/link'
import AdminLayout from '@/components/admin/AdminLayout'
import { mockStudents, mockGrades } from '@/lib/mockData'

export default function AdminGrades() {
  const [selectedStudent, setSelectedStudent] = useState('')
  const [selectedTrimester, setSelectedTrimester] = useState('1')

  const studentGrades = selectedStudent
    ? mockGrades.filter(g => g.studentId === selectedStudent && g.trimester === parseInt(selectedTrimester))
    : []

  const student = mockStudents.find(s => s.id === selectedStudent)

  return (
    <AdminLayout>
      <div className="p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Gestion des notes</h1>
            <p className="text-textGray">Consulter et saisir les notes des élèves</p>
          </div>
        </div>

        {/* Filters */}
        <div className="card mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Élève
              </label>
              <select
                value={selectedStudent}
                onChange={(e) => setSelectedStudent(e.target.value)}
                className="input-field"
              >
                <option value="">Sélectionnez un élève</option>
                {mockStudents.map((student) => (
                  <option key={student.id} value={student.id}>
                    {student.firstName} {student.lastName} - {student.class}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Trimestre
              </label>
              <select
                value={selectedTrimester}
                onChange={(e) => setSelectedTrimester(e.target.value)}
                className="input-field"
              >
                <option value="1">Trimestre 1</option>
                <option value="2">Trimestre 2</option>
                <option value="3">Trimestre 3</option>
              </select>
            </div>

            <div className="flex items-end">
              <Link
                href="/admin/grades/add"
                className="btn-primary w-full"
              >
                ➕ Ajouter une note
              </Link>
            </div>
          </div>
        </div>

        {/* Student Info */}
        {student && (
          <div className="card mb-6 bg-blue-50 border-blue-200">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold">
                {student.firstName[0]}{student.lastName[0]}
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">
                  {student.firstName} {student.lastName}
                </h3>
                <p className="text-textGray">
                  {student.class} - Matricule: {student.matricule}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Grades Table */}
        {selectedStudent ? (
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Notes - Trimestre {selectedTrimester}
            </h2>
            {studentGrades.length > 0 ? (
              <>
                <div className="overflow-x-auto">
                  <table className="min-w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Matière</th>
                        <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Note</th>
                        <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Coefficient</th>
                        <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Commentaire</th>
                        <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {studentGrades.map((grade) => (
                        <tr key={grade.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 text-sm font-medium text-gray-900">{grade.subject}</td>
                          <td className="px-6 py-4 text-center">
                            <span className={`inline-block px-3 py-1 rounded-full font-bold ${
                              grade.grade >= 16 ? 'bg-green-100 text-green-800' :
                              grade.grade >= 14 ? 'bg-blue-100 text-blue-800' :
                              grade.grade >= 10 ? 'bg-yellow-100 text-yellow-800' :
                              'bg-red-100 text-red-800'
                            }`}>
                              {grade.grade}/20
                            </span>
                          </td>
                          <td className="px-6 py-4 text-center text-sm text-gray-700">x{grade.coefficient}</td>
                          <td className="px-6 py-4 text-center text-sm text-gray-600 italic">
                            {grade.comment || '-'}
                          </td>
                          <td className="px-6 py-4 text-center">
                            <div className="flex justify-center gap-2">
                              <button
                                className="px-3 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200"
                                onClick={() => alert('Fonction de modification à implémenter')}
                              >
                                ✏️
                              </button>
                              <button
                                className="px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200"
                                onClick={() => {
                                  if (confirm(`Supprimer la note de ${grade.subject} ?`)) {
                                    alert('Fonction de suppression à implémenter')
                                  }
                                }}
                              >
                                🗑️
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Average */}
                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-gray-900">
                      Moyenne du trimestre:
                    </span>
                    <span className="text-2xl font-bold text-primary">
                      {(() => {
                        const totalPoints = studentGrades.reduce((sum, g) => sum + (g.grade * g.coefficient), 0)
                        const totalCoef = studentGrades.reduce((sum, g) => sum + g.coefficient, 0)
                        return (totalPoints / totalCoef).toFixed(2)
                      })()}/20
                    </span>
                  </div>
                </div>
              </>
            ) : (
              <div className="text-center py-12 text-gray-500">
                Aucune note pour ce trimestre
              </div>
            )}
          </div>
        ) : (
          <div className="card text-center py-12">
            <div className="text-6xl mb-4">📊</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Sélectionnez un élève
            </h3>
            <p className="text-textGray">
              Choisissez un élève dans le menu déroulant ci-dessus pour voir ses notes
            </p>
          </div>
        )}
      </div>
    </AdminLayout>
  )
}
