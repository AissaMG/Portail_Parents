'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/admin/AdminLayout'
import { mockStudents } from '@/lib/mockData'

const subjects = [
  'Mathématiques',
  'Français',
  'Anglais',
  'Histoire-Géographie',
  'Sciences Physiques',
  'Sciences de la Vie et de la Terre',
  'EPS',
  'Arts Plastiques',
  'Musique',
  'Technologie',
]

export default function AddGrade() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    studentId: '',
    subject: '',
    grade: '',
    trimester: '1',
    coefficient: '1',
    comment: '',
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.studentId) newErrors.studentId = 'Sélectionnez un élève'
    if (!formData.subject) newErrors.subject = 'Sélectionnez une matière'
    if (!formData.grade) {
      newErrors.grade = 'La note est requise'
    } else {
      const gradeNum = parseFloat(formData.grade)
      if (isNaN(gradeNum) || gradeNum < 0 || gradeNum > 20) {
        newErrors.grade = 'La note doit être entre 0 et 20'
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    const student = mockStudents.find(s => s.id === formData.studentId)
    
    console.log('Note à sauvegarder:', formData)
    alert(`Note ajoutée avec succès!\n\nÉlève: ${student?.firstName} ${student?.lastName}\nMatière: ${formData.subject}\nNote: ${formData.grade}/20\n\nNote: Cette fonction sera connectée à la vraie base de données Prisma.`)
    
    router.push('/admin/grades')
  }

  const selectedStudent = mockStudents.find(s => s.id === formData.studentId)

  return (
    <AdminLayout>
      <div className="p-8">
        <div className="mb-8">
          <button 
            onClick={() => router.back()}
            className="text-primary hover:text-blue-800 flex items-center gap-2 mb-4"
          >
            <span>←</span> Retour
          </button>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Ajouter une note</h1>
          <p className="text-textGray">Saisissez les informations de la note</p>
        </div>

        <div className="card max-w-2xl">
          {/* Student Info Preview */}
          {selectedStudent && (
            <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center text-lg font-bold">
                  {selectedStudent.firstName[0]}{selectedStudent.lastName[0]}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {selectedStudent.firstName} {selectedStudent.lastName}
                  </h3>
                  <p className="text-sm text-textGray">
                    {selectedStudent.class} - {selectedStudent.matricule}
                  </p>
                </div>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Student Selection */}
            <div>
              <label htmlFor="studentId" className="block text-sm font-medium text-gray-700 mb-2">
                Élève *
              </label>
              <select
                id="studentId"
                name="studentId"
                value={formData.studentId}
                onChange={handleChange}
                className={`input-field ${errors.studentId ? 'border-red-500' : ''}`}
              >
                <option value="">Sélectionnez un élève</option>
                {mockStudents.map((student) => (
                  <option key={student.id} value={student.id}>
                    {student.firstName} {student.lastName} - {student.class}
                  </option>
                ))}
              </select>
              {errors.studentId && <p className="mt-1 text-sm text-danger">{errors.studentId}</p>}
            </div>

            {/* Subject */}
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                Matière *
              </label>
              <select
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className={`input-field ${errors.subject ? 'border-red-500' : ''}`}
              >
                <option value="">Sélectionnez une matière</option>
                {subjects.map((subject) => (
                  <option key={subject} value={subject}>
                    {subject}
                  </option>
                ))}
              </select>
              {errors.subject && <p className="mt-1 text-sm text-danger">{errors.subject}</p>}
            </div>

            {/* Grade and Coefficient */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="grade" className="block text-sm font-medium text-gray-700 mb-2">
                  Note (sur 20) *
                </label>
                <input
                  type="number"
                  id="grade"
                  name="grade"
                  value={formData.grade}
                  onChange={handleChange}
                  step="0.5"
                  min="0"
                  max="20"
                  placeholder="Ex: 15.5"
                  className={`input-field ${errors.grade ? 'border-red-500' : ''}`}
                />
                {errors.grade && <p className="mt-1 text-sm text-danger">{errors.grade}</p>}
              </div>

              <div>
                <label htmlFor="coefficient" className="block text-sm font-medium text-gray-700 mb-2">
                  Coefficient *
                </label>
                <select
                  id="coefficient"
                  name="coefficient"
                  value={formData.coefficient}
                  onChange={handleChange}
                  className="input-field"
                >
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5</option>
                </select>
              </div>
            </div>

            {/* Trimester */}
            <div>
              <label htmlFor="trimester" className="block text-sm font-medium text-gray-700 mb-2">
                Trimestre *
              </label>
              <select
                id="trimester"
                name="trimester"
                value={formData.trimester}
                onChange={handleChange}
                className="input-field"
              >
                <option value="1">Trimestre 1</option>
                <option value="2">Trimestre 2</option>
                <option value="3">Trimestre 3</option>
              </select>
            </div>

            {/* Comment */}
            <div>
              <label htmlFor="comment" className="block text-sm font-medium text-gray-700 mb-2">
                Commentaire (optionnel)
              </label>
              <textarea
                id="comment"
                name="comment"
                value={formData.comment}
                onChange={handleChange}
                rows={3}
                placeholder="Ex: Bon travail, continue ainsi..."
                className="input-field"
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-4 pt-4">
              <button type="submit" className="btn-primary flex-1">
                ✅ Enregistrer la note
              </button>
              <button
                type="button"
                onClick={() => router.back()}
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-medium"
              >
                Annuler
              </button>
            </div>
          </form>
        </div>
      </div>
    </AdminLayout>
  )
}
