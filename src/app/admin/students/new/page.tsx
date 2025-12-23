'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminLayout from '@/components/admin/AdminLayout'

export default function NewStudent() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    matricule: '',
    firstName: '',
    lastName: '',
    class: '',
    schoolYear: '2023-2024',
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.matricule.trim()) {
      newErrors.matricule = 'Le matricule est requis'
    }
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'Le prénom est requis'
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Le nom est requis'
    }
    if (!formData.class.trim()) {
      newErrors.class = 'La classe est requise'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    // TODO: Save to database using Prisma
    console.log('Données à sauvegarder:', formData)
    
    alert(`Élève "${formData.firstName} ${formData.lastName}" ajouté avec succès!\n\nNote: Cette fonction sera connectée à la vraie base de données Prisma.`)
    
    router.push('/admin/students')
  }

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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Ajouter un élève</h1>
          <p className="text-textGray">Remplissez le formulaire pour créer un nouveau profil élève</p>
        </div>

        <div className="card max-w-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Matricule */}
            <div>
              <label htmlFor="matricule" className="block text-sm font-medium text-gray-700 mb-2">
                Numéro de matricule *
              </label>
              <input
                type="text"
                id="matricule"
                name="matricule"
                value={formData.matricule}
                onChange={handleChange}
                placeholder="Ex: MAT2024003"
                className={`input-field ${errors.matricule ? 'border-red-500' : ''}`}
              />
              {errors.matricule && (
                <p className="mt-1 text-sm text-danger">{errors.matricule}</p>
              )}
            </div>

            {/* First Name */}
            <div>
              <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                Prénom *
              </label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="Ex: Pierre"
                className={`input-field ${errors.firstName ? 'border-red-500' : ''}`}
              />
              {errors.firstName && (
                <p className="mt-1 text-sm text-danger">{errors.firstName}</p>
              )}
            </div>

            {/* Last Name */}
            <div>
              <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                Nom *
              </label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Ex: Dupont"
                className={`input-field ${errors.lastName ? 'border-red-500' : ''}`}
              />
              {errors.lastName && (
                <p className="mt-1 text-sm text-danger">{errors.lastName}</p>
              )}
            </div>

            {/* Class */}
            <div>
              <label htmlFor="class" className="block text-sm font-medium text-gray-700 mb-2">
                Classe *
              </label>
              <select
                id="class"
                name="class"
                value={formData.class}
                onChange={handleChange}
                className={`input-field ${errors.class ? 'border-red-500' : ''}`}
              >
                <option value="">Sélectionnez une classe</option>
                <option value="6ème A">6ème A</option>
                <option value="6ème B">6ème B</option>
                <option value="5ème A">5ème A</option>
                <option value="5ème B">5ème B</option>
                <option value="4ème A">4ème A</option>
                <option value="4ème B">4ème B</option>
                <option value="3ème A">3ème A</option>
                <option value="3ème B">3ème B</option>
              </select>
              {errors.class && (
                <p className="mt-1 text-sm text-danger">{errors.class}</p>
              )}
            </div>

            {/* School Year */}
            <div>
              <label htmlFor="schoolYear" className="block text-sm font-medium text-gray-700 mb-2">
                Année scolaire *
              </label>
              <select
                id="schoolYear"
                name="schoolYear"
                value={formData.schoolYear}
                onChange={handleChange}
                className="input-field"
              >
                <option value="2023-2024">2023-2024</option>
                <option value="2024-2025">2024-2025</option>
                <option value="2025-2026">2025-2026</option>
              </select>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                className="btn-primary flex-1"
              >
                ✅ Enregistrer l'élève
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
